if (document.querySelector('#give-feedback')) {
  const reviewsBox = document.querySelector('#reviews');
  let fetched = [];
  function renderReviews(message = '') {
    const reviews = [...fetched, ...b.reviews].slice(0, 3);
    reviewsBox.innerHTML = (reviews.length ? '<div class="reviewlist">' + reviews.map(r =>
      '<blockquote><span class="stars" aria-label="'+r.rating+' out of 5 stars">'+
      '★'.repeat(r.rating)+'☆'.repeat(5-r.rating)+'</span><p>'+esc(r.text)+'</p><cite>'+esc(r.name)+'</cite></blockquote>'
    ).join('')+'</div>' : '<p>Had your car detailed here? Be the first to share your experience.</p>') +
    (message ? '<p role="status">'+esc(message)+'</p>' : '');
  }
  async function refreshReviews() {
    try {
      const response = await fetch('api/reviews', {cache:'no-store'});
      if (!response.ok) throw Error();
      fetched = await response.json();
      renderReviews();
    } catch { renderReviews('Live reviews are currently unavailable.'); }
  }
  refreshReviews();
  document.querySelector('#give-feedback').onclick = () => {
    const choices = [1,2,3,4,5].map(n => '<label><input required type="radio" name="rating" value="'+n+'" aria-label="'+n+' stars"><span aria-hidden="true">★</span></label>').join('');
    show('<form class="reviewform"><h2 id="review-heading">Rate your visit</h2><fieldset><legend>Your rating</legend><div class="ratingchoices">'+choices+'</div><output class="rating-label">Choose a star rating</output></fieldset><label>Display name<input type="text" name="name" maxlength="50" required></label><label>Your feedback<textarea name="text" rows="4" maxlength="600" required></textarea></label><p class="notice">Your name, rating and feedback will appear publicly on this site.</p><p class="notice" role="status"></p><button class="btn red" type="submit">Post feedback</button></form>');
    const form = modal.querySelector('form');
    modal.setAttribute('aria-labelledby','review-heading');
    modal.addEventListener('close',()=>modal.removeAttribute('aria-labelledby'),{once:true});
    form.onchange = event => {
      if(event.target.name==='rating') form.querySelector('.rating-label').textContent=event.target.value+' out of 5 stars';
    };
    const submissionId = crypto.randomUUID();
    form.onsubmit = async event => {
      event.preventDefault();
      const button = form.querySelector('button');
      const status = form.querySelector('[role=status]');
      const fields = new FormData(form);
      button.disabled = true;
      status.textContent = 'Posting…';
      try {
        const response = await fetch('api/reviews', {method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({
          id:submissionId, name:fields.get('name'), rating:Number(fields.get('rating')), text:fields.get('text')
        })});
        if(!response.ok) throw Error(response.status===400?'Enter your display name, a rating and a short review.':'Your review could not be confirmed. Please try again.');
        if (form.isConnected) modal.close();
        await refreshReviews();
        reviewsBox.insertAdjacentHTML('afterbegin','<p role="status">Thank you for sharing your feedback.</p>');
      } catch(error) {
        status.textContent=error.message;
        button.disabled=false;
      }
    };
  };
}
