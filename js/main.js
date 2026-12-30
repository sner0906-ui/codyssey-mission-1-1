
// =========================================
// SHIN DAMI — Visual Journal & Portfolio
// =========================================

// 01. 기본 요소 선택

const root = document.documentElement;
const header = document.querySelector("#header");
const menuToggle = document.querySelector("#menu-toggle");
const navLinks = document.querySelector("#nav-links");
const themeToggle = document.querySelector("#theme-toggle");
const backToTop = document.querySelector("#back-to-top");

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
);

// 02. 모바일 햄버거 메뉴

const closeMenu = () => {
    navLinks.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "메뉴 열기");
    menuToggle.textContent = "☰";
};

menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("active");

    menuToggle.textContent = isOpen ? "✕" : "☰";
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "메뉴 닫기" : "메뉴 열기"
    );
});

document.querySelectorAll(".nav-links a").forEach((link) => {
    link.addEventListener("click", closeMenu);
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        closeMenu();
    }
});

window.addEventListener("resize", () => {
    if (window.innerWidth >= 768) {
        closeMenu();
    }
});

// 03. 부드러운 스크롤

document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
        const target = document.querySelector(
            link.getAttribute("href")
        );

        if (target) {
            event.preventDefault();

            target.scrollIntoView({
                behavior: reducedMotion.matches
                    ? "instant"
                    : "smooth"
            });
        }
    });
});

// 04. 스크롤 감지 및 상단 이동

const updateScroll = () => {
    const scrollY = window.scrollY;

    header.classList.toggle("scrolled", scrollY >= 60);
    backToTop.hidden = scrollY < 300;
};

window.addEventListener("scroll", updateScroll, {
    passive: true
});

backToTop.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: reducedMotion.matches
            ? "instant"
            : "smooth"
    });
});

updateScroll();

// 05. 다크 모드 및 시스템 테마 감지

const systemTheme = window.matchMedia(
    "(prefers-color-scheme: dark)"
);

const getSavedTheme = () => {
    try {
        return localStorage.getItem("theme");
    } catch {
        return null;
    }
};

const applyTheme = (theme) => {
    root.dataset.theme = theme;

    themeToggle.textContent =
        theme === "dark" ? "Light" : "Dark";

    themeToggle.setAttribute(
        "aria-pressed",
        String(theme === "dark")
    );
};

const savedTheme = getSavedTheme();

applyTheme(
    savedTheme === "dark" || savedTheme === "light"
        ? savedTheme
        : systemTheme.matches ? "dark" : "light"
);

themeToggle.addEventListener("click", () => {
    const nextTheme =
        root.dataset.theme === "dark" ? "light" : "dark";

    applyTheme(nextTheme);

    try {
        localStorage.setItem("theme", nextTheme);
    } catch {
        // 저장이 불가능해도 현재 테마는 유지
    }
});

systemTheme.addEventListener("change", (event) => {
    const saved = getSavedTheme();

    if (saved !== "dark" && saved !== "light") {
        applyTheme(event.matches ? "dark" : "light");
    }
});

// 06. 스크롤 등장 애니메이션

const sections = document.querySelectorAll(".section");

if ("IntersectionObserver" in window &&
    !reducedMotion.matches) {

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.2
        }
    );

    sections.forEach((section) => {
        section.classList.add("reveal");
        observer.observe(section);
    });
}

// 07. Hero 타이핑 애니메이션
// 별도의 인트로 화면 없이 실행

const typingText = document.querySelector("#typing-text");
const introduction = typingText.textContent.trim();

if (!reducedMotion.matches) {
    let typingIndex = 0;

    typingText.textContent = "";

    const typeNextLetter = () => {
        typingIndex += 1;

        typingText.textContent =
            introduction.slice(0, typingIndex);

        if (typingIndex < introduction.length) {
            setTimeout(typeNextLetter, 65);
        }
    };

    typeNextLetter();
}

// 08. GitHub API 기본 설정

const githubUsername = "sner0906-ui";

const repoList = document.querySelector("#repo-list");
const repoStatus = document.querySelector("#repo-status");
const retryButton = document.querySelector("#retry-button");

const languageFilters = document.querySelector(
    "#language-filters"
);

let repositories = [];
let selectedLanguage = "all";

// 외부 데이터가 HTML 코드로 실행되지 않도록 처리

const escapeHTML = (value) => {
    return String(value ?? "")
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#39;");
};

// 09. GitHub 프로젝트 카드 생성
// 구조분해 할당과 템플릿 리터럴 활용

const createRepoCard = (repository) => {
    const {
        name,
        description,
        language,
        html_url,
        stargazers_count
    } = repository;

    const safeUrl =
        typeof html_url === "string" &&
        html_url.startsWith("https://github.com/")
            ? html_url
            : `https://github.com/${githubUsername}`;

    return `
        <article class="repo-card">

            <p class="micro">
                ${escapeHTML(language || "Other")}
            </p>

            <h3>${escapeHTML(name)}</h3>

            <p>
                ${escapeHTML(
                    description || "GitHub 프로젝트 저장소입니다."
                )}
            </p>

            <p>
                Stars: ${escapeHTML(stargazers_count)}
            </p>

            <a href="${escapeHTML(safeUrl)}"
               target="_blank"
               rel="noopener noreferrer">
                View on GitHub ↗
            </a>

        </article>
    `;
};

// 10. 프로젝트 목록 화면 출력
// filter와 map 배열 메서드 활용

const renderRepositories = () => {
    repoList.innerHTML = "";

    const filteredRepositories = repositories.filter(
        (repository) => {
            return selectedLanguage === "all" ||
                (repository.language || "Other") ===
                selectedLanguage;
        }
    );

    if (filteredRepositories.length === 0) {
        repoStatus.textContent =
            "표시할 프로젝트가 없습니다.";
        return;
    }

    repoStatus.textContent =
        `${filteredRepositories.length}개의 프로젝트`;

    repoList.innerHTML = filteredRepositories
        .map(createRepoCard)
        .join("");
};

// 11. 프로그래밍 언어별 필터링

const renderFilters = () => {
    languageFilters.innerHTML = "";

    const languages = [
        ...new Set(
            repositories.map(
                (repository) =>
                    repository.language || "Other"
            )
        )
    ].sort();

    const filterOptions = ["all", ...languages];

    filterOptions.forEach((language) => {
        const button = document.createElement("button");

        button.type = "button";
        button.classList.add("filter-button");
        button.dataset.language = language;

        button.textContent =
            language === "all" ? "All" : language;

        const isActive = language === selectedLanguage;

        button.classList.toggle("active", isActive);

        button.setAttribute(
            "aria-pressed",
            String(isActive)
        );

        button.addEventListener("click", () => {

            selectedLanguage = language;

            document.querySelectorAll(".filter-button")
                .forEach((item) => {

                    const active =
                        item.dataset.language ===
                        selectedLanguage;

                    item.classList.toggle("active", active);

                    item.setAttribute(
                        "aria-pressed",
                        String(active)
                    );
                });

            renderRepositories();
        });

        languageFilters.appendChild(button);
    });
};

// 12. GitHub 데이터 요청
// fetch, async/await, try/catch 활용

const fetchRepositories = async () => {

    repoStatus.textContent =
        "GitHub 프로젝트를 불러오는 중입니다...";

    repoList.innerHTML = "";
    languageFilters.innerHTML = "";
    retryButton.hidden = true;

    try {
        const response = await fetch(
            `https://api.github.com/users/${githubUsername}/repos?sort=updated&per_page=100`
        );

        if (response.status === 403 ||
            response.status === 429) {

            throw new Error(
                "GitHub API 요청 한도를 초과했거나 접근이 제한되었습니다."
            );
        }

        if (!response.ok) {
            throw new Error(
                `요청 실패 (${response.status})`
            );
        }

        const data = await response.json();

        repositories = data.filter(
            (repository) => !repository.fork
        );

        selectedLanguage = "all";

        renderFilters();
        renderRepositories();

    } catch (error) {

        repoStatus.textContent =
            `프로젝트를 불러오지 못했습니다. ${error.message}`;

        retryButton.hidden = false;
    }
};

retryButton.addEventListener(
    "click",
    fetchRepositories
);

fetchRepositories();

// 13. 문의 양식 요소 선택

const contactForm = document.querySelector("#contact-form");
const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const messageInput = document.querySelector("#message");
const submitButton = document.querySelector("#submit-button");
const formStatus = document.querySelector("#form-status");

const formFields = [
    nameInput,
    emailInput,
    messageInput
];

// 14. 문의 양식 유효성 검사

const validateField = (field) => {

    const value = field.value.trim();

    const errorElement = document.querySelector(
        `#${field.id}-error`
    );

    let errorMessage = "";

    if (!value) {

        const messages = {
            name: "이름을 입력해주세요.",
            email: "이메일을 입력해주세요.",
            message: "메시지를 입력해주세요."
        };

        errorMessage = messages[field.id];

    } else if (
        field.id === "email" &&
        field.validity.typeMismatch
    ) {

        errorMessage =
            "올바른 이메일 주소를 입력해주세요.";
    }

    errorElement.textContent = errorMessage;

    field.setAttribute(
        "aria-invalid",
        String(Boolean(errorMessage))
    );

    return errorMessage === "";
};

formFields.forEach((field) => {

    field.addEventListener("input", () => {

        validateField(field);

        formStatus.textContent = "";

        formStatus.classList.remove(
            "success",
            "error"
        );
    });
});

submitButton.disabled = false;

// 15. Formspree 실제 이메일 전송

const formEndpoint =
    "https://formspree.io/f/mjyrzbzl";

// 16. 문의 양식 제출 이벤트

contactForm.addEventListener("submit", async (event) => {

    event.preventDefault();

    formStatus.classList.remove(
        "success",
        "error"
    );

    const validationResults = formFields.map(
        (field) => validateField(field)
    );

    // 입력값이 올바르지 않은 경우

    if (!validationResults.every(Boolean)) {

        formStatus.textContent =
            "입력 내용을 다시 확인해주세요.";

        formStatus.classList.add("error");

        const invalidIndex =
            validationResults.indexOf(false);

        formFields[invalidIndex].focus();

        return;
    }

    // 전송 진행 상태

    submitButton.disabled = true;

    submitButton.textContent = "Sending...";

    formStatus.textContent =
        "메시지를 전송하고 있습니다.";

    try {

        const response = await fetch(formEndpoint, {
            method: "POST",

            body: new FormData(contactForm),

            headers: {
                Accept: "application/json"
            }
        });

        if (!response.ok) {
            throw new Error("이메일 전송에 실패했습니다.");
        }

        // 전송 성공 상태

        formStatus.textContent =
            "메시지가 성공적으로 전송되었습니다.";

        formStatus.classList.add("success");

        contactForm.reset();

        formFields.forEach((field) => {

            field.removeAttribute("aria-invalid");

            document.querySelector(
                `#${field.id}-error`
            ).textContent = "";
        });

    } catch (error) {

        // 전송 실패 상태

        formStatus.textContent =
            "메시지 전송에 실패했습니다. 다시 시도해주세요.";

        formStatus.classList.add("error");

    } finally {

        // 전송 종료 후 버튼 복구

        submitButton.disabled = false;

        submitButton.textContent =
            "Send message ↗";
    }
});
