function openShareMenu() {
	if (navigator.share) {
		navigator
			.share({
        title: '{{ page.title }}',
        text: '{{ page.description }}',
        url: '{{ page.permalink }}',
			})
			.then(() => console.log("Successful share"))
			.catch((error) => console.log("Error sharing:", error));
	}
}

document.getElementById("share-button").addEventListener("click", openShareMenu);
