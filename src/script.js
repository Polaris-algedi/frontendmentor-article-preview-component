document.addEventListener("DOMContentLoaded", function () {
  const shareButton = document.querySelector(".share-button");
  const shareOptions = document.querySelector(".share-options");
  const cardFooter = document.querySelector(".card-footer");

  if (shareButton && shareOptions && cardFooter) {
    shareButton.addEventListener("click", function (e) {
      e.preventDefault();

      // Check if mobile or desktop
      const isMobile = window.innerWidth <= 768;

      if (isMobile) {
        // Mobile: toggle the entire footer background
        cardFooter.classList.toggle("active");
        shareButton.classList.toggle("active");
      } else {
        // Desktop: toggle the popup
        shareOptions.classList.toggle("active");
        shareButton.classList.toggle("active");
      }
    });

    // Close share options when clicking outside
    document.addEventListener("click", function (e) {
      if (!shareButton.contains(e.target) && !shareOptions.contains(e.target)) {
        shareOptions.classList.remove("active");
        shareButton.classList.remove("active");
        cardFooter.classList.remove("active");
      }
    });

    // Handle window resize to ensure proper behavior
    window.addEventListener("resize", function () {
      // Reset all active states on resize
      shareOptions.classList.remove("active");
      shareButton.classList.remove("active");
      cardFooter.classList.remove("active");
    });
  }
});
