// ... (your existing setup code and button functions: updateCarouselPosition, goToNextItem, goToPrevItem) ...

        let isDragging = false;
        let startPosX = 0; // Where the drag started (mouse X)
        let currentTranslate = 0; // The actual translateX value during drag
        let prevTranslate = 0; // The translateX value before the drag started
        let dragThreshold = 50; // Pixels to trigger a swipe

        // Helper function to set transform
        function setSliderPosition() {
            carousel.style.transform = `translateX(${currentTranslate}px)`;
        }

        // --- Event Listeners for Drag ---
        carousel.addEventListener('mousedown', (e) => {
            isDragging = true;
            carousel.style.cursor = 'grabbing';
            startPosX = e.pageX;
            prevTranslate = -currentIndex * carouselContainerWidth; // Get base position
            carousel.style.transition = 'none'; // Disable transition during drag
        });

        carousel.addEventListener('mousemove', (e) => {
            if (!isDragging) return;
            e.preventDefault(); // Prevent default browser drag behavior (selection, etc.)
            const currentPosX = e.pageX;
            const dragDelta = currentPosX - startPosX; // How much mouse moved from start

            currentTranslate = prevTranslate + dragDelta; // Apply drag to previous position
            setSliderPosition(); // Update visual position during drag
        });

        // Consolidate the end drag logic for mouseup and mouseleave
        const endDrag = () => {
            if (!isDragging) return; // If not dragging, do nothing
            isDragging = false;
            carousel.style.cursor = 'grab';
            carousel.style.transition = 'transform 0.3s ease-in-out'; // Re-enable transition

            const draggedAmount = currentTranslate - prevTranslate; // Total displacement during drag

            if (Math.abs(draggedAmount) > dragThreshold) {
                if (draggedAmount < 0) { // Swiped left (mouse moved left, content moves left)
                    goToNextItem();
                } else { // Swiped right (mouse moved right, content moves right)
                    goToPrevItem();
                }
            } else {
                // Not enough drag, snap back to original position
                updateCarouselPosition();
            }
        };

        // Attach mouseup to the document to catch releases outside the carousel
        document.addEventListener('mouseup', endDrag);
        // Attach mouseleave to the carousel itself to stop dragging if mouse leaves
        carousel.addEventListener('mouseleave', endDrag);

        // Optional: Touch events for mobile
        carousel.addEventListener('touchstart', (e) => {
            isDragging = true;
            carousel.style.cursor = 'grabbing';
            startPosX = e.touches[0].pageX; // Use touch's X position
            prevTranslate = -currentIndex * carouselContainerWidth;
            carousel.style.transition = 'none';
        });

        carousel.addEventListener('touchmove', (e) => {
            if (!isDragging) return;
            e.preventDefault(); // Prevent scrolling on touch devices during drag
            const currentPosX = e.touches[0].pageX;
            const dragDelta = currentPosX - startPosX;
            currentTranslate = prevTranslate + dragDelta;
            setSliderPosition();
        });

        // Touch end events
        const endTouch = () => {
            if (!isDragging) return;
            isDragging = false;
            carousel.style.cursor = 'grab';
            carousel.style.transition = 'transform 0.3s ease-in-out';

            const draggedAmount = currentTranslate - prevTranslate;

            if (Math.abs(draggedAmount) > dragThreshold) {
                if (draggedAmount < 0) {
                    goToNextItem();
                } else {
                    goToPrevItem();
                }
            } else {
                updateCarouselPosition();
            }
        };

        carousel.addEventListener('touchend', endTouch);
        carousel.addEventListener('touchcancel', endTouch); // Handles cases where touch is interrupted

        // Initial setup for the carousel position
        updateCarouselPosition(false); // Make initial positioning instant