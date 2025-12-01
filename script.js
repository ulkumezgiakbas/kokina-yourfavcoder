document.addEventListener("DOMContentLoaded", () => {
    const kokinaWrapper = document.querySelector(".kokina-wrapper");
    const stem = document.querySelector(".stem");
    const leaves = Array.from(document.querySelectorAll(".leaf"));
    const berries = Array.from(document.querySelectorAll(".berry"));
    const ribbon = document.querySelector(".ribbon");
    const codeTag = document.querySelector(".code-tag");
    const replayBtn = document.querySelector(".replay-btn");
  
    function runAnimation() {
      kokinaWrapper.classList.remove("sway");
      kokinaWrapper.style.opacity = "0";
      kokinaWrapper.style.transform = "translateY(24px)";
  
      stem.classList.remove("drawn");
  
      leaves.forEach(l => {
        l.classList.remove("visible");
        l.style.opacity = "0";
      });
  
      berries.forEach(b => {
        b.classList.remove("visible", "burst");
        b.style.opacity = "0";
      });
  
      ribbon.classList.remove("visible");
      codeTag.classList.remove("visible");
  
      setTimeout(() => {
        kokinaWrapper.style.transition = "opacity 0.8s ease-out, transform 0.8s ease-out";
        kokinaWrapper.style.opacity = "1";
        kokinaWrapper.style.transform = "translateY(0)";
      }, 600);
  
      setTimeout(() => {
        stem.classList.add("drawn");
      }, 700);
  
      const leafStartDelay = 1600;
      const leafStep = 120;
  
      leaves.forEach((leaf, index) => {
        setTimeout(() => {
          leaf.classList.add("visible");
        }, leafStartDelay + index * leafStep);
      });
  
      const berryStartDelay = leafStartDelay + leaves.length * leafStep + 200;
      const berryStep = 110;
  
      berries.forEach((berry, index) => {
        setTimeout(() => {
          berry.classList.add("visible");
        }, berryStartDelay + index * berryStep);
      });
  
      const ribbonDelay = berryStartDelay + berries.length * berryStep + 200;
  
      setTimeout(() => {
        ribbon.classList.add("visible");
      }, ribbonDelay);
  
      setTimeout(() => {
        codeTag.classList.add("visible");
      }, ribbonDelay + 250);
  
      const swayDelay = ribbonDelay + 800;
      setTimeout(() => {
        kokinaWrapper.classList.add("sway");
      }, swayDelay);
    }
  
    runAnimation();
  
    if (replayBtn) {
      replayBtn.addEventListener("click", () => {
        runAnimation();
      });
    }
  
    berries.forEach((berry) => {
      berry.addEventListener("click", () => {
        berry.classList.remove("burst");
        void berry.offsetWidth;
        berry.classList.add("burst");
  
        kokinaWrapper.style.animationDuration = "1.6s";
        setTimeout(() => {
          kokinaWrapper.style.animationDuration = "";
        }, 800);
      });
    });
  });
  