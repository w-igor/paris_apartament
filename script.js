document.addEventListener("DOMContentLoaded", () =>
{
    function FitSize(natural_width, natural_height, max_width, max_height)
    {
        var scale = Math.min(max_width / natural_width, max_height / natural_height);
        return { width: natural_width * scale, height: natural_height * scale };
    }
    document.querySelectorAll("section.gallery img").forEach(image =>
    {
        image.addEventListener("click", () =>
        {
            if (document.querySelector(".lightbox > img")) return;
            var image_rect = image.getBoundingClientRect();
            var phantom = document.createElement("div");
            phantom.className = "phantom";
            phantom.style.width = image_rect.width + "px";
            phantom.style.height = image_rect.height + "px";
            image.parentNode.insertBefore(phantom, image);
            document.querySelector(".lightbox").appendChild(image);
            document.querySelector(".lightbox").classList.add("open");
            document.body.classList.add("no_scroll");
            image.style.top = image_rect.top + "px";
            image.style.left = image_rect.left + "px";
            image.original_size = { width: image_rect.width, height: image_rect.height };
            var max_width = window.innerWidth * 0.75;
            var max_height = window.innerHeight * 0.75;
            var target = FitSize(image.naturalWidth, image.naturalHeight, max_width, max_height);
            image.expanded_size = target;
            image.animate(
            [
                {
                    top: image_rect.top + "px",
                    left: image_rect.left + "px",
                    width: image_rect.width + "px",
                    height: image_rect.height + "px",
                    transform: "translate(0, 0)",
                    borderRadius: "12px",
                },
                {
                    top: "50%",
                    left: "50%",
                    width: target.width + "px",
                    height: target.height + "px",
                    transform: "translate(-50%, -50%)",
                    borderRadius: "20px",
                },
            ], { duration: 200, fill: "forwards" });
        });
    });
    document.querySelector(".lightbox").addEventListener("click", (evt) =>
    {
        var lightbox_image = document.querySelector(".lightbox > img");
        if (evt.target == lightbox_image) return;
        var phantom = document.querySelector("section.gallery .phantom");
        var phantom_rect = phantom.getBoundingClientRect();
        document.querySelector(".lightbox").classList.remove("open");
        document.body.classList.remove("no_scroll");
        lightbox_image.animate(
        [
            {
                top: "50%",
                left: "50%",
                width: lightbox_image.expanded_size.width + "px",
                height: lightbox_image.expanded_size.height + "px",
                transform: "translate(-50%, -50%)",
                borderRadius: "20px",
            },
            {
                top: phantom_rect.top + "px",
                left: phantom_rect.left + "px",
                width: lightbox_image.original_size.width + "px",
                height: lightbox_image.original_size.height + "px",
                transform: "translate(0, 0)",
                borderRadius: "12px",
            },
        ],
        { duration: 200, fill: "forwards" }).onfinish = () =>
        {
            lightbox_image.removeAttribute("style");
            phantom.replaceWith(lightbox_image);
            lightbox_image.getAnimations().forEach(animation => animation.cancel());
        };
    });
});