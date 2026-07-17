"use strict";

document.addEventListener("DOMContentLoaded", function () {

    /* =========================================
       دالة مختصرة لجلب العناصر
    ========================================= */

    const getElement = function (id) {
        return document.getElementById(id);
    };


    /* =========================================
       الشاشات
    ========================================= */

    const splashScreen =
        getElement("splashScreen");

    const otpScreen =
        getElement("otpScreen");

    const signupScreen =
        getElement("signupScreen");

    const loginScreen =
        getElement("loginScreen");

    const financialSetupScreen =
        getElement("financialSetupScreen");


    /* =========================================
       الأدوات العلوية
    ========================================= */

    const languageButton =
        getElement("languageButton");

    const languageButtonText =
        getElement("languageButtonText");

    const locationButton =
        getElement("locationButton");

    const qrButton =
        getElement("qrButton");

    const themeButton =
        getElement("themeButton");

    const themeColorMeta =
        getElement("themeColorMeta");


    /* =========================================
       عناصر التسجيل
    ========================================= */

    const registerForm =
        getElement("registerForm");

    const commercialRegInput =
        getElement("commercialRegInput");

    const registerTermsCheck =
        getElement("registerTermsCheck");

    const registerButton =
        getElement("registerButton");

    const registerError =
        getElement("registerError");


    /* =========================================
       عناصر إنشاء الحساب (الشاشة الثالثة)
    ========================================= */

    const verifyScreen =
        getElement("verifyScreen");

    const otpInputs =
        Array.from(
            document.querySelectorAll(".otp-input")
        );

    const otpResendButton =
        getElement("otpResendButton");

    const otpCountdown =
        getElement("otpCountdown");

    const otpCountdownWrap =
        getElement("otpCountdownWrap");

    const otpError =
        getElement("otpError");

    const otpProgressDots =
        Array.from(
            document.querySelectorAll("#otpProgress span")
        );


    const signupForm =
        getElement("signupForm");

    const signupIdNumber =
        getElement("signupIdNumber");

    const signupJobTitle =
        getElement("signupJobTitle");

    const signupPassword =
        getElement("signupPassword");

    const signupConfirmPassword =
        getElement("signupConfirmPassword");

    const signupPassToggle =
        getElement("signupPassToggle");

    const signupConfirmPassToggle =
        getElement("signupConfirmPassToggle");

    const termsCheckbox =
        getElement("termsCheckbox");

    /* ── شاشة تسجيل الدخول (قبل OTP) ── */
    const loginEntryScreen =
        getElement("loginEntryScreen");

    const loginEntryForm =
        getElement("loginEntryForm");

    const leCommercialReg =
        getElement("leCommercialReg");

    const leIdNumber =
        getElement("leIdNumber");

    const lePassword =
        getElement("lePassword");

    const lePasswordWrap =
        getElement("lePasswordWrap");

    const lePassToggle =
        getElement("lePassToggle");

    const leError =
        getElement("leError");

    const loginEntryButton =
        getElement("loginEntryButton");

    const signupButton =
        getElement("signupButton");

    const termsError =
        getElement("termsError");


    /* =========================================
       عناصر تسجيل الدخول
    ========================================= */

    const loginForm =
        getElement("loginForm");

    const loginIdentity =
        getElement("loginIdentity");

    const loginPassword =
        getElement("loginPassword");

    const passwordBox =
        getElement("passwordBox");

    const passwordToggle =
        getElement("passwordToggle");

    const loginIdentityError =
        getElement("loginIdentityError");

    const loginPasswordError =
        getElement("loginPasswordError");

    const loginSubmit =
        getElement("loginSubmit");

    const returnSignupLink =
        getElement("returnSignupLink");

    const forgotLink =
        getElement("forgotLink");


    /* =========================================
       عناصر الواجهة الخامسة
    ========================================= */

    const financialSetupForm =
        getElement("financialSetupForm");

    const monthlyIncomeInput =
        getElement("monthlyIncomeInput");

    const monthlyExpensesInput =
        getElement("monthlyExpensesInput");

    const monthlyCommitmentsInput =
        getElement("monthlyCommitmentsInput");

    const goalOptions =
        Array.from(
            document.querySelectorAll(".goal-option")
        );

    const otherGoalWrapper =
        getElement("otherGoalWrapper");

    const otherGoalInput =
        getElement("otherGoalInput");

    const financialError =
        getElement("financialError");

    const financialSubmitButton =
        getElement("financialSubmitButton");


    /* =========================================
       عناصر QR
    ========================================= */

    const qrModal =
        getElement("qrModal");

    const qrOverlay =
        getElement("qrOverlay");

    const qrCloseButton =
        getElement("qrCloseButton");

    const qrVideo =
        getElement("qrVideo");

    const qrStatus =
        getElement("qrStatus");


    /* =========================================
       المتغيرات
    ========================================= */

    let currentLanguage =
        localStorage.getItem("namaa-language") === "en"
            ? "en"
            : "ar";

    let selectedGoal =
        "home";

    let qrStream =
        null;

    let otpCompleted =
        false;


    /* =========================================
       الترجمة
    ========================================= */

    const translations = {

        ar: {

            brandName:
                "نماء",

            splashTagline:
                "قرارات اليوم... نجاح الغد",

            brandTagline:
                "قراراتك اليوم... نماءٌ لغدك",

            otpTitle:
                "كلمة المرور لمرة واحدة",

            otpDescription:
                "أدخل الرمز المكوّن من أربعة أرقام",

            signupTitle:
                "إنشاء حساب",

            signupDescription:
                "ابدأ رحلتك نحو قرارات مالية أكثر ذكاءً",

            loginTitle:
                "تسجيل الدخول",

            loginDescription:
                "مرحبًا بعودتك! سجّل دخولك لمتابعة رحلتك نحو مستقبل مالي أكثر ذكاءً",

            identityLabel:
                "اسم المستخدم أو رقم الهوية",

            phoneLabel:
                "رقم الجوال",

            phoneHint:
                "أدخل رقم الجوال المرتبط بأبشر",

            passwordLabel:
                "كلمة المرور",

            rememberMe:
                "تذكرني",

            forgotPassword:
                "نسيت اسم المستخدم أو كلمة المرور؟",

            openAccount:
                "فتح حساب أو",

            register:
                "تسجيل",

            termsStart:
                "أوافق على",

            termsConditions:
                "الشروط والأحكام",

            termsMiddle:
                "، كما أؤكد قراءة وفهم",

            privacyNotice:
                "إشعار الخصوصية",

            signupButton:
                "إنشاء حساب",

            loginButton:
                "تسجيل الدخول",

            financialSetupTitle:
                "إعداد رحلتك المالية",

            financialSetupDescription:
                "لنأخذ لمحة سريعة عن دخلك، مصروفاتك، والتزاماتك لبناء تحليل مالي مخصص لك.",

            monthlyIncome:
                "الدخل الشهري",

            monthlyIncomeHint:
                "إجمالي دخلك الشهري بعد الخصومات",

            monthlyExpenses:
                "المصروفات الشهرية",

            monthlyExpensesHint:
                "جميع مصروفاتك الأساسية والترفيهية",

            monthlyCommitments:
                "الالتزامات الشهرية",

            monthlyCommitmentsHint:
                "القروض، الإيجار، الفواتير والأقساط",

            financialGoal:
                "هدفك المالي",

            financialGoalHint:
                "اختر ما يصف هدفك المالي الأساسي",

            goalHome:
                "شراء منزل",

            goalEducation:
                "تعليم",

            goalInvestment:
                "استثمار",

            goalOther:
                "أخرى",

            otherGoalLabel:
                "اكتب هدفك المالي",

            otherGoalPlaceholder:
                "مثال: السفر أو شراء سيارة",

            analyzeFinancialPosition:
                "تحليل وضعي المالي",

            financialPrivacyCaption:
                "بياناتك آمنة وتُستخدم فقط لإنشاء توصياتك المالية.",

            qrTitle:
                "مسح رمز QR",

            qrDescription:
                "وجّه الكاميرا نحو رمز QR",

            qrStarting:
                "جاري تشغيل الكاميرا...",

            qrReady:
                "وجّه الكاميرا نحو الرمز",

            qrError:
                "تعذر تشغيل الكاميرا. تأكد من منح الإذن.",

            otpSuccess:
                "تم التحقق بنجاح",

            otpIncomplete:
                "يرجى إدخال رمز التحقق كاملًا",

            identityError:
                "يرجى إدخال اسم المستخدم أو رقم الهوية",

            phoneError:
                "يرجى إدخال رقم جوال سعودي صحيح",

            termsError:
                "يجب الموافقة على الشروط والأحكام",

            passwordError:
                "كلمة المرور يجب أن تكون 6 أحرف على الأقل",

            financialNumbersError:
                "يرجى إدخال قيم مالية صحيحة.",

            otherGoalError:
                "يرجى كتابة هدفك المالي.",

            showPassword:
                "إظهار كلمة المرور",

            hidePassword:
                "إخفاء كلمة المرور",

            darkMode:
                "تفعيل الوضع الداكن",

            lightMode:
                "تفعيل الوضع الفاتح"

        },


        en: {

            brandName:
                "Namaa",

            splashTagline:
                "Today’s decisions... tomorrow’s success",

            brandTagline:
                "Today’s decisions... growth for tomorrow",

            otpTitle:
                "One-Time Password",

            otpDescription:
                "Enter the 4-digit verification code",

            signupTitle:
                "Create an Account",

            signupDescription:
                "Start your journey toward smarter financial decisions",

            loginTitle:
                "Sign In",

            loginDescription:
                "Welcome back! Sign in to continue your journey toward a smarter financial future",

            identityLabel:
                "Username or National ID",

            phoneLabel:
                "Mobile Number",

            phoneHint:
                "Enter the mobile number registered with Absher",

            passwordLabel:
                "Password",

            rememberMe:
                "Remember me",

            forgotPassword:
                "Forgot your username or password?",

            openAccount:
                "Open an account or",

            register:
                "Register",

            termsStart:
                "I agree to the",

            termsConditions:
                "Terms and Conditions",

            termsMiddle:
                ", and confirm that I have read and understood the",

            privacyNotice:
                "Privacy Notice",

            signupButton:
                "Create Account",

            loginButton:
                "Sign In",

            financialSetupTitle:
                "Set Up Your Financial Journey",

            financialSetupDescription:
                "Let’s take a quick look at your income, expenses, and commitments to build a personalized financial analysis.",

            monthlyIncome:
                "Monthly Income",

            monthlyIncomeHint:
                "Your total monthly income after deductions",

            monthlyExpenses:
                "Monthly Expenses",

            monthlyExpensesHint:
                "All essential and lifestyle expenses",

            monthlyCommitments:
                "Monthly Commitments",

            monthlyCommitmentsHint:
                "Loans, rent, bills, and installments",

            financialGoal:
                "Your Financial Goal",

            financialGoalHint:
                "Choose the option that best describes your main financial goal",

            goalHome:
                "Buy a Home",

            goalEducation:
                "Education",

            goalInvestment:
                "Investment",

            goalOther:
                "Other",

            otherGoalLabel:
                "Write your financial goal",

            otherGoalPlaceholder:
                "Example: Travel or buy a car",

            analyzeFinancialPosition:
                "Analyze My Financial Position",

            financialPrivacyCaption:
                "Your data is secure and is used only to create your financial recommendations.",

            qrTitle:
                "Scan QR Code",

            qrDescription:
                "Point your camera at the QR code",

            qrStarting:
                "Starting camera...",

            qrReady:
                "Point the camera at the code",

            qrError:
                "Camera could not be started. Please allow camera access.",

            otpSuccess:
                "Verified successfully",

            otpIncomplete:
                "Please enter the complete verification code",

            identityError:
                "Please enter your username or National ID",

            phoneError:
                "Please enter a valid Saudi mobile number",

            termsError:
                "You must accept the terms and conditions",

            passwordError:
                "Password must contain at least 6 characters",

            financialNumbersError:
                "Please enter valid financial values.",

            otherGoalError:
                "Please enter your financial goal.",

            showPassword:
                "Show password",

            hidePassword:
                "Hide password",

            darkMode:
                "Enable dark mode",

            lightMode:
                "Enable light mode"

        }

    };


    /* =========================================
       اللغة
    ========================================= */

    function applyLanguage(language) {

        currentLanguage =
            language === "en"
                ? "en"
                : "ar";


        const isArabic =
            currentLanguage === "ar";


        document.documentElement.lang =
            currentLanguage;


        document.documentElement.dir =
            isArabic
                ? "rtl"
                : "ltr";


        languageButtonText.textContent =
            isArabic
                ? "En"
                : "ع";


        languageButton.setAttribute(
            "aria-label",

            isArabic
                ? "Switch to English"
                : "التبديل إلى العربية"
        );


        document
            .querySelectorAll("[data-i18n]")
            .forEach(function (element) {

                const key =
                    element.dataset.i18n;


                const text =
                    translations[currentLanguage][key];


                if (text !== undefined) {

                    element.textContent =
                        text;

                }

            });


        document
            .querySelectorAll("[data-i18n-placeholder]")
            .forEach(function (element) {

                const key =
                    element.dataset.i18nPlaceholder;


                const text =
                    translations[currentLanguage][key];


                if (text !== undefined) {

                    element.placeholder =
                        text;

                }

            });


        updateThemeLabel();

        updatePasswordLabel();


        localStorage.setItem(
            "namaa-language",
            currentLanguage
        );

    }


    /* =========================================
       وصف زر الدارك مود
    ========================================= */

    function updateThemeLabel() {

        const isDark =
            document.documentElement
                .classList
                .contains("dark-mode");


        themeButton.setAttribute(
            "aria-label",

            isDark
                ? translations[currentLanguage].lightMode
                : translations[currentLanguage].darkMode
        );

    }


    /* =========================================
       وصف زر كلمة المرور
    ========================================= */

    function updatePasswordLabel() {

        const visible =
            loginPassword.type === "text";


        passwordToggle.setAttribute(
            "aria-label",

            visible
                ? translations[currentLanguage].hidePassword
                : translations[currentLanguage].showPassword
        );

    }


    /* =========================================
       الدارك مود
    ========================================= */

    function applyTheme(theme) {

        const isDark =
            theme === "dark";


        document.documentElement
            .classList
            .toggle(
                "dark-mode",
                isDark
            );


        themeButton.setAttribute(
            "aria-pressed",
            String(isDark)
        );


        if (themeColorMeta) {

            themeColorMeta.content =
                isDark
                    ? "#071525"
                    : "#112f57";

        }


        localStorage.setItem(
            "namaa-theme",

            isDark
                ? "dark"
                : "light"
        );


        updateThemeLabel();

    }


    /* =========================================
       الانتقال بين الشاشات
    ========================================= */

    function openScreen(
        currentScreen,
        nextScreen,
        focusElement
    ) {

        if (!currentScreen || !nextScreen) {

            console.error(
                "تعذر الانتقال بين الشاشات."
            );

            return;

        }


        currentScreen.classList.add(
            "leaving"
        );


        window.setTimeout(function () {

            currentScreen.classList.remove(
                "active",
                "loaded",
                "leaving"
            );


            currentScreen.setAttribute(
                "aria-hidden",
                "true"
            );


            nextScreen.classList.add(
                "active"
            );


            nextScreen.setAttribute(
                "aria-hidden",
                "false"
            );


            nextScreen.scrollTop =
                0;


            requestAnimationFrame(function () {

                requestAnimationFrame(function () {

                    nextScreen.classList.add(
                        "loaded"
                    );

                });

            });


            if (focusElement) {

                window.setTimeout(function () {

                    focusElement.focus();

                }, 900);

            }

        }, 550);

    }


    /* =========================================
       تحويل الأرقام العربية
    ========================================= */

    function normalizeNumber(value) {

        const arabicNumbers =
            "٠١٢٣٤٥٦٧٨٩";

        const persianNumbers =
            "۰۱۲۳۴۵۶۷۸۹";


        return String(value)
            .split("")
            .map(function (character) {

                const arabicIndex =
                    arabicNumbers.indexOf(
                        character
                    );


                const persianIndex =
                    persianNumbers.indexOf(
                        character
                    );


                if (arabicIndex !== -1) {

                    return String(
                        arabicIndex
                    );

                }


                if (persianIndex !== -1) {

                    return String(
                        persianIndex
                    );

                }


                return character;

            })
            .join("")
            .replace(/\D/g, "");

    }


    /* =========================================
       تنسيق المبالغ
    ========================================= */

    function formatMoneyInput(input) {

        if (!input) {
            return;
        }


        const number =
            normalizeNumber(
                input.value
            );


        input.value =
            number
                ? Number(number)
                    .toLocaleString("en-US")
                : "";

    }


    function getMoneyValue(input) {

        if (!input) {
            return 0;
        }


        return Number(
            normalizeNumber(
                input.value
            )
        );

    }


    /* =========================================
       زر اللغة
    ========================================= */

    languageButton.addEventListener(
        "click",
        function () {

            applyLanguage(
                currentLanguage === "ar"
                    ? "en"
                    : "ar"
            );

        }
    );


    /* =========================================
       زر الدارك مود
    ========================================= */

    themeButton.addEventListener(
        "click",
        function () {

            const isDark =
                document.documentElement
                    .classList
                    .contains("dark-mode");


            applyTheme(
                isDark
                    ? "light"
                    : "dark"
            );

        }
    );


    /* =========================================
       زر الموقع
    ========================================= */

    locationButton.addEventListener(
        "click",
        function () {

            const mapUrl =
                "https://www.google.com/maps/search/?api=1&query=Alinma+Bank+Head+Office+Riyadh";


            window.open(
                mapUrl,
                "_blank",
                "noopener,noreferrer"
            );

        }
    );


    /* =========================================
       تشغيل واجهة البداية
    ========================================= */

    requestAnimationFrame(function () {

        requestAnimationFrame(function () {

            splashScreen.classList.add(
                "loaded"
            );

        });

    });


    window.setTimeout(function () {

        openScreen(
            splashScreen,
            otpScreen,
            commercialRegInput
        );

    }, 4200);


    /* =========================================
       نموذج التسجيل
    ========================================= */

    registerForm.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();

            registerError.textContent = "";


            if (!registerTermsCheck.checked) {

                registerError.textContent =
                    "يرجى الموافقة على الشروط والأحكام أولاً";

                return;

            }


            registerButton.classList.add("loading");
            registerButton.disabled = true;


            window.setTimeout(function () {

                registerButton.classList.remove("loading");
                registerButton.disabled = false;

                openScreen(
                    otpScreen,
                    signupScreen,
                    signupIdNumber
                );

            }, 900);

        }
    );


    /* =========================================
       إنشاء الحساب
    ========================================= */

    /* =========================================
       منطق شاشة OTP
    ========================================= */

    let otpCountdownTimer = null;

    function startOtpCountdown() {

        let seconds = 60;

        otpCountdown.textContent = seconds;
        otpCountdownWrap.style.display = "inline";
        otpResendButton.disabled = true;

        clearInterval(otpCountdownTimer);

        otpCountdownTimer = setInterval(function () {

            seconds -= 1;
            otpCountdown.textContent = seconds;

            if (seconds <= 0) {
                clearInterval(otpCountdownTimer);
                otpResendButton.disabled = false;
                otpCountdownWrap.style.display = "none";
            }

        }, 1000);

    }


    function resetOtpInputs() {
        otpInputs.forEach(function (input) {
            input.value = "";
            input.classList.remove("filled", "success");
        });
        updateOtpProgress();
    }


    /* تحديث نقاط التقدم */
    function updateOtpProgress() {
        const filled = otpInputs.filter(function (i) {
            return !!i.value;
        }).length;

        otpProgressDots.forEach(function (dot, i) {
            dot.classList.toggle("active", i < filled);
        });
    }


    /* انتقال تلقائي عند اكتمال الرمز */
    function triggerOtpSuccess() {

        /* موجة تيل cascade على كل خانة بتأخير متسلسل */
        otpInputs.forEach(function (input, i) {
            window.setTimeout(function () {
                input.classList.add("success");
            }, i * 80);
        });

        /* انتقال للشاشة التالية بعد انتهاء الأنيميشن */
        window.setTimeout(function () {

            clearInterval(otpCountdownTimer);
            resetOtpInputs();

            /* الانتقال للداشبورد — الشاشتان في DOMContentLoaded منفصلَين */
            var dbScreen = document.getElementById("dashboardScreen");

            if (!dbScreen) { return; }

            verifyScreen.classList.add("leaving");

            window.setTimeout(function () {

                verifyScreen.classList.remove("active", "loaded", "leaving");
                verifyScreen.setAttribute("aria-hidden", "true");

                dbScreen.classList.add("active");
                dbScreen.setAttribute("aria-hidden", "false");
                dbScreen.scrollTop = 0;

                requestAnimationFrame(function () {
                    requestAnimationFrame(function () {
                        dbScreen.classList.add("loaded");
                        if (typeof window.initDashboardV2 === "function") {
                            window.initDashboardV2();
                        }
                    });
                });

            }, 550);

        }, 820);

    }


    otpInputs.forEach(function (input, index) {

        /* ── كتابة رقم ── */
        input.addEventListener("keydown", function (e) {

            /* أرقام 0-9 من الكيبورد العادي والـ numpad */
            if (/^[0-9]$/.test(e.key)) {

                e.preventDefault();

                input.value = e.key;
                input.classList.add("filled");
                updateOtpProgress();

                if (index < otpInputs.length - 1) {

                    /* انتقال فوري للخانة التالية */
                    otpInputs[index + 1].focus();

                } else {

                    /* الخانة الأخيرة — تحقق إذا الكل ممتلئ */
                    const allFilled = otpInputs.every(function (i) {
                        return !!i.value;
                    });

                    if (allFilled) {
                        input.blur();
                        triggerOtpSuccess();
                    }

                }

            }

            /* ── حذف رقم ── */
            if (e.key === "Backspace") {

                e.preventDefault();

                if (input.value) {

                    input.value = "";
                    input.classList.remove("filled", "success");
                    updateOtpProgress();

                } else if (index > 0) {

                    otpInputs[index - 1].focus();
                    otpInputs[index - 1].value = "";
                    otpInputs[index - 1].classList.remove("filled", "success");
                    updateOtpProgress();

                }

            }

        });

        /* ── لصق الرمز كاملاً ── */
        input.addEventListener("paste", function (e) {

            e.preventDefault();

            const pasted = (e.clipboardData || window.clipboardData)
                .getData("text")
                .replace(/\D/g, "")
                .slice(0, 4);

            pasted.split("").forEach(function (char, i) {
                if (otpInputs[i]) {
                    otpInputs[i].value = char;
                    otpInputs[i].classList.add("filled");
                }
            });

            updateOtpProgress();

            if (pasted.length >= 4) {
                otpInputs[3].blur();
                triggerOtpSuccess();
            } else {
                otpInputs[Math.min(pasted.length, 3)].focus();
            }

        });

        /* ── منع كتابة أي شيء غير رقمي ── */
        input.addEventListener("input", function () {
            input.value = input.value.replace(/\D/g, "").slice(0, 1);
        });

    });


    otpResendButton.addEventListener("click", function () {
        resetOtpInputs();
        startOtpCountdown();
        otpInputs[0].focus();
    });


    document
        .querySelectorAll(".check-card a")
        .forEach(function (link) {

            link.addEventListener(
                "click",
                function (event) {

                    event.preventDefault();

                }
            );

        });


    /* ── toggle كلمة المرور — الشاشة الثالثة ── */
    signupPassToggle.addEventListener("click", function () {
        const hidden = signupPassword.type === "password";
        signupPassword.type = hidden ? "text" : "password";
        signupPassToggle.classList.toggle("showing", hidden);
    });

    signupConfirmPassToggle.addEventListener("click", function () {
        const hidden = signupConfirmPassword.type === "password";
        signupConfirmPassword.type = hidden ? "text" : "password";
        signupConfirmPassToggle.classList.toggle("showing", hidden);
    });


    signupForm.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();

            signupButton.classList.add("loading");
            signupButton.disabled = true;

            window.setTimeout(function () {

                signupButton.classList.remove("loading");
                signupButton.disabled = false;

                openScreen(
                    signupScreen,
                    loginEntryScreen,
                    leCommercialReg
                );

            }, 800);

        }
    );


    /* =========================================
       شاشة تسجيل الدخول (قبل OTP)
    ========================================= */

    lePassToggle.addEventListener("click", function () {
        const hidden = lePassword.type === "password";
        lePassword.type = hidden ? "text" : "password";
        lePassToggle.classList.toggle("showing", hidden);
    });


    loginEntryForm.addEventListener("submit", function (event) {

        event.preventDefault();

        leError.textContent = "";
        let valid = true;

        if (!leCommercialReg.value.trim()) {
            leCommercialReg.classList.add("invalid");
            valid = false;
        } else {
            leCommercialReg.classList.remove("invalid");
        }

        if (!leIdNumber.value.trim()) {
            leIdNumber.classList.add("invalid");
            valid = false;
        } else {
            leIdNumber.classList.remove("invalid");
        }

        if (!lePassword.value) {
            lePasswordWrap.classList.add("invalid");
            valid = false;
        } else {
            lePasswordWrap.classList.remove("invalid");
        }

        if (!valid) { return; }

        loginEntryButton.classList.add("loading");
        loginEntryButton.disabled = true;

        window.setTimeout(function () {

            loginEntryButton.classList.remove("loading");
            loginEntryButton.disabled = false;

            resetOtpInputs();
            startOtpCountdown();

            openScreen(
                loginEntryScreen,
                verifyScreen,
                otpInputs[0]
            );

        }, 900);

    });


    /* =========================================
       تسجيل الدخول
    ========================================= */

    passwordToggle.addEventListener(
        "click",
        function () {

            const hidden =
                loginPassword.type ===
                "password";


            loginPassword.type =
                hidden
                    ? "text"
                    : "password";


            passwordToggle.classList.toggle(
                "showing",
                hidden
            );


            passwordToggle.setAttribute(
                "aria-pressed",
                String(hidden)
            );


            updatePasswordLabel();


            loginPassword.focus();

        }
    );


    forgotLink.addEventListener(
        "click",
        function (event) {

            event.preventDefault();

        }
    );


    returnSignupLink.addEventListener(
        "click",
        function (event) {

            event.preventDefault();


            openScreen(
                loginScreen,
                signupScreen,
                signupIdNumber
            );

        }
    );


    loginForm.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();


            loginIdentityError.textContent =
                "";

            loginPasswordError.textContent =
                "";


            loginIdentity.classList.remove(
                "invalid"
            );

            passwordBox.classList.remove(
                "invalid"
            );


            const identity =
                loginIdentity.value.trim();


            const password =
                loginPassword.value;


            let valid =
                true;


            if (identity.length < 4) {

                loginIdentity.classList.add(
                    "invalid"
                );


                loginIdentityError.textContent =
                    translations[
                        currentLanguage
                    ].identityError;


                valid =
                    false;

            }


            if (password.length < 6) {

                passwordBox.classList.add(
                    "invalid"
                );


                loginPasswordError.textContent =
                    translations[
                        currentLanguage
                    ].passwordError;


                valid =
                    false;

            }


            if (!valid) {
                return;
            }


            loginSubmit.classList.add(
                "loading"
            );


            loginSubmit.disabled =
                true;


            window.setTimeout(function () {

                loginSubmit.classList.remove(
                    "loading"
                );


                loginSubmit.disabled =
                    false;


                loadSavedFinancialProfile();


                openScreen(
                    loginScreen,
                    financialSetupScreen,
                    monthlyIncomeInput
                );

            }, 1100);

        }
    );


    /* =========================================
       حقول المبالغ
    ========================================= */

    [
        monthlyIncomeInput,
        monthlyExpensesInput,
        monthlyCommitmentsInput
    ].forEach(function (input) {

        input.addEventListener(
            "focus",
            function () {

                input.value =
                    normalizeNumber(
                        input.value
                    );

            }
        );


        input.addEventListener(
            "input",
            function () {

                input.value =
                    normalizeNumber(
                        input.value
                    );

            }
        );


        input.addEventListener(
            "blur",
            function () {

                formatMoneyInput(
                    input
                );

            }
        );

    });


    /* =========================================
       اختيار الهدف المالي
    ========================================= */

    goalOptions.forEach(function (
        goalOption
    ) {

        goalOption.addEventListener(
            "click",
            function () {

                selectedGoal =
                    goalOption.dataset.goal;


                goalOptions.forEach(
                    function (option) {

                        option.classList.toggle(
                            "selected",
                            option === goalOption
                        );

                    }
                );


                otherGoalWrapper.classList.toggle(
                    "visible",
                    selectedGoal === "other"
                );


                financialError.textContent =
                    "";


                if (
                    selectedGoal === "other"
                ) {

                    window.setTimeout(function () {

                        otherGoalInput.focus();

                    }, 150);

                }

            }
        );

    });


    /* =========================================
       تحميل بيانات المستخدم المحفوظة
    ========================================= */

    function loadSavedFinancialProfile() {

        const savedProfile =
            localStorage.getItem(
                "namaa-financial-profile"
            );


        if (!savedProfile) {

            formatMoneyInput(
                monthlyIncomeInput
            );

            formatMoneyInput(
                monthlyExpensesInput
            );

            formatMoneyInput(
                monthlyCommitmentsInput
            );

            return;

        }


        try {

            const profile =
                JSON.parse(
                    savedProfile
                );


            monthlyIncomeInput.value =
                profile.monthlyIncome ??
                9500;


            monthlyExpensesInput.value =
                profile.monthlyExpenses ??
                7200;


            monthlyCommitmentsInput.value =
                profile.monthlyCommitments ??
                2500;


            selectedGoal =
                profile.goal ||
                "home";


            otherGoalInput.value =
                profile.otherGoal ||
                "";


            goalOptions.forEach(
                function (option) {

                    option.classList.toggle(
                        "selected",

                        option.dataset.goal ===
                        selectedGoal
                    );

                }
            );


            otherGoalWrapper.classList.toggle(
                "visible",
                selectedGoal === "other"
            );


            formatMoneyInput(
                monthlyIncomeInput
            );

            formatMoneyInput(
                monthlyExpensesInput
            );

            formatMoneyInput(
                monthlyCommitmentsInput
            );

        } catch (error) {

            console.error(
                "تعذر تحميل البيانات المالية:",
                error
            );

        }

    }


    /* =========================================
       حفظ بيانات الواجهة الخامسة
    ========================================= */

    financialSetupForm.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();


            financialError.textContent =
                "";


            const monthlyIncome =
                getMoneyValue(
                    monthlyIncomeInput
                );


            const monthlyExpenses =
                getMoneyValue(
                    monthlyExpensesInput
                );


            const monthlyCommitments =
                getMoneyValue(
                    monthlyCommitmentsInput
                );


            if (
                monthlyIncome <= 0 ||
                monthlyExpenses < 0 ||
                monthlyCommitments < 0
            ) {

                financialError.textContent =
                    translations[
                        currentLanguage
                    ].financialNumbersError;


                return;

            }


            if (
                selectedGoal === "other" &&
                !otherGoalInput.value.trim()
            ) {

                financialError.textContent =
                    translations[
                        currentLanguage
                    ].otherGoalError;


                otherGoalInput.focus();


                return;

            }


            const financialProfile = {

                customerIdentity:
                    loginIdentity.value.trim(),

                monthlyIncome:
                    monthlyIncome,

                monthlyExpenses:
                    monthlyExpenses,

                monthlyCommitments:
                    monthlyCommitments,

                goal:
                    selectedGoal,

                otherGoal:
                    selectedGoal === "other"
                        ? otherGoalInput.value.trim()
                        : "",

                remainingAmount:
                    monthlyIncome -
                    monthlyExpenses -
                    monthlyCommitments,

                savedAt:
                    new Date().toISOString()

            };


            localStorage.setItem(
                "namaa-financial-profile",

                JSON.stringify(
                    financialProfile
                )
            );


            financialSubmitButton.classList.add(
                "loading"
            );


            financialSubmitButton.disabled =
                true;


            window.setTimeout(function () {

                financialSubmitButton.classList.remove(
                    "loading"
                );


                financialSubmitButton.disabled =
                    false;


                console.log(
                    "Financial profile:",
                    financialProfile
                );


                /*
                    سنضع هنا الانتقال إلى
                    واجهة الرسومات البيانية لاحقًا.
                */

            }, 1100);

        }
    );


    /* =========================================
       QR
    ========================================= */

    async function startQrScanner() {

        qrModal.classList.add(
            "open"
        );


        qrModal.setAttribute(
            "aria-hidden",
            "false"
        );


        qrStatus.textContent =
            translations[
                currentLanguage
            ].qrStarting;


        if (
            !navigator.mediaDevices ||
            !navigator.mediaDevices.getUserMedia
        ) {

            qrStatus.textContent =
                translations[
                    currentLanguage
                ].qrError;


            return;

        }


        try {

            qrStream =
                await navigator.mediaDevices
                    .getUserMedia({

                        video: {

                            facingMode: {
                                ideal:
                                    "environment"
                            }

                        },

                        audio:
                            false

                    });


            qrVideo.srcObject =
                qrStream;


            await qrVideo.play();


            qrStatus.textContent =
                translations[
                    currentLanguage
                ].qrReady;

        } catch (error) {

            qrStatus.textContent =
                translations[
                    currentLanguage
                ].qrError;


            console.error(
                "Camera error:",
                error
            );

        }

    }


    function closeQrScanner() {

        qrModal.classList.remove(
            "open"
        );


        qrModal.setAttribute(
            "aria-hidden",
            "true"
        );


        if (qrStream) {

            qrStream
                .getTracks()
                .forEach(function (track) {

                    track.stop();

                });


            qrStream =
                null;

        }


        qrVideo.srcObject =
            null;

    }


    qrButton.addEventListener(
        "click",
        startQrScanner
    );


    qrOverlay.addEventListener(
        "click",
        closeQrScanner
    );


    qrCloseButton.addEventListener(
        "click",
        closeQrScanner
    );


    document.addEventListener(
        "keydown",
        function (event) {

            if (
                event.key === "Escape" &&
                qrModal.classList.contains("open")
            ) {

                closeQrScanner();

            }

        }
    );


    /* =========================================
       تشغيل الإعدادات المحفوظة
    ========================================= */

    const savedTheme =
        localStorage.getItem(
            "namaa-theme"
        );


    applyTheme(
        savedTheme === "dark"
            ? "dark"
            : "light"
    );


    applyLanguage(
        currentLanguage
    );


    /*
        نكشف openScreen على window حتى يتمكن
        DOMContentLoaded الثاني من استدعائها
    */

    window.openScreen =
        openScreen;

});
/* =========================================
   الواجهة السادسة: لوحة التحليل المالي
   إضافة مستقلة بدون تعديل الواجهات السابقة
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    "use strict";


    /* =========================================
       عناصر الواجهة الخامسة والسادسة
    ========================================= */

    const financialSetupForm =
        document.getElementById(
            "financialSetupForm"
        );


    const financialSetupScreen =
        document.getElementById(
            "financialSetupScreen"
        );


    const financialSubmitButton =
        document.getElementById(
            "financialSubmitButton"
        );


    const dashboardScreen =
        document.getElementById(
            "dashboardScreen"
        );


    const predictionScreen =
        document.getElementById(
            "predictionScreen"
        );


    const dashboardWelcome =
        document.getElementById(
            "dashboardWelcome"
        );


    const dashboardIncome =
        document.getElementById(
            "dashboardIncome"
        );


    const dashboardExpenses =
        document.getElementById(
            "dashboardExpenses"
        );


    const dashboardSavingRate =
        document.getElementById(
            "dashboardSavingRate"
        );


    const dashboardGoalProgress =
        document.getElementById(
            "dashboardGoalProgress"
        );


    const dashboardGoalAmount =
        document.getElementById(
            "dashboardGoalAmount"
        );


    const goalProgressBar =
        document.getElementById(
            "goalProgressBar"
        );


    const availableBalance =
        document.getElementById(
            "availableBalance"
        );


    const balanceChange =
        document.getElementById(
            "balanceChange"
        );


    const dashboardPeriodSelect =
        document.getElementById(
            "dashboardPeriodSelect"
        );


    const donutTotal =
        document.getElementById(
            "donutTotal"
        );


    const needsPercentage =
        document.getElementById(
            "needsPercentage"
        );


    const luxuryPercentage =
        document.getElementById(
            "luxuryPercentage"
        );


    const commitmentPercentage =
        document.getElementById(
            "commitmentPercentage"
        );


    const growthPercentage =
        document.getElementById(
            "growthPercentage"
        );


    const balanceLineCanvas =
        document.getElementById(
            "balanceLineChart"
        );


    const spendingDonutCanvas =
        document.getElementById(
            "spendingDonutChart"
        );


    const behaviorAnalysisButton =
        document.getElementById(
            "behaviorAnalysisButton"
        );


    const loginIdentity =
        document.getElementById(
            "loginIdentity"
        );


    let balanceLineChart =
        null;


    let spendingDonutChart =
        null;


    let currentDashboardProfile =
        null;


    /*
        إذا لم تتم إضافة HTML الواجهة السادسة بعد،
        لا نشغّل بقية الكود حتى لا يظهر خطأ.
    */

    if (
        !financialSetupForm ||
        !financialSetupScreen ||
        !dashboardScreen
    ) {

        console.warn(
            "تعذر تشغيل لوحة التحليل: تأكدي من إضافة HTML الواجهة السادسة."
        );

        return;

    }


    /* =========================================
       تحويل الأرقام العربية إلى إنجليزية
    ========================================= */

    function dashboardNormalizeNumber(
        value
    ) {

        const arabicNumbers =
            "٠١٢٣٤٥٦٧٨٩";


        const persianNumbers =
            "۰۱۲۳۴۵۶۷۸۹";


        return String(
            value ?? ""
        )
            .split("")
            .map(
                function (
                    character
                ) {

                    const arabicIndex =
                        arabicNumbers.indexOf(
                            character
                        );


                    const persianIndex =
                        persianNumbers.indexOf(
                            character
                        );


                    if (
                        arabicIndex !== -1
                    ) {

                        return String(
                            arabicIndex
                        );

                    }


                    if (
                        persianIndex !== -1
                    ) {

                        return String(
                            persianIndex
                        );

                    }


                    return character;

                }
            )
            .join("")
            .replace(
                /[^\d.-]/g,
                ""
            );

    }


    /* =========================================
       تحويل القيمة إلى رقم آمن
    ========================================= */

    function dashboardToNumber(
        value
    ) {

        const normalized =
            dashboardNormalizeNumber(
                value
            );


        const number =
            Number(
                normalized
            );


        return Number.isFinite(
            number
        )
            ? number
            : 0;

    }


    /* =========================================
       تنسيق الأرقام
    ========================================= */

    function dashboardFormatNumber(
        value,
        maximumFractionDigits = 0
    ) {

        return Number(
            value || 0
        ).toLocaleString(
            "en-US",
            {

                maximumFractionDigits:
                    maximumFractionDigits

            }
        );

    }


    /* =========================================
       تقريب النسبة
    ========================================= */

    function dashboardFormatPercent(
        value
    ) {

        return (
            Math.round(
                Number(
                    value || 0
                ) *
                10
            ) /
            10
        ).toFixed(
            1
        );

    }


    /* =========================================
       قراءة بيانات المستخدم المحفوظة
    ========================================= */

    function getSavedFinancialProfile() {

        const savedProfile =
            localStorage.getItem(
                "namaa-financial-profile"
            );


        if (
            !savedProfile
        ) {

            return null;

        }


        try {

            return JSON.parse(
                savedProfile
            );

        } catch (
            error
        ) {

            console.error(
                "تعذر قراءة بيانات المستخدم:",
                error
            );


            return null;

        }

    }


    /* =========================================
       تحديد اسم الترحيب
    ========================================= */

    function getDashboardCustomerName(
        profile
    ) {

        const identity =
            String(
                profile.customerIdentity ||
                loginIdentity?.value ||
                ""
            ).trim();


        /*
            إذا كانت القيمة كلها أرقام،
            نستخدم عبارة عامة بدل عرض رقم الهوية.
        */

        if (
            !identity ||
            /^\d+$/.test(
                identity
            )
        ) {

            return "عميلنا";

        }


        return identity
            .split(
                /\s+/
            )[0];

    }


    /* =========================================
       تحديد الهدف المالي
    ========================================= */

    function getGoalInformation(
        profile
    ) {

        const goalSettings = {

            home: {

                title:
                    "شراء منزل",

                target:
                    500000

            },

            education: {

                title:
                    "التعليم",

                target:
                    80000

            },

            investment: {

                title:
                    "الاستثمار",

                target:
                    100000

            },

            other: {

                title:
                    profile.otherGoal ||
                    "هدف مالي",

                target:
                    50000

            }

        };


        return (
            goalSettings[
                profile.goal
            ] ||
            goalSettings.home
        );

    }


    /* =========================================
       حساب توزيع الإنفاق
    ========================================= */

    function calculateSpendingCategories(
        profile
    ) {

        const expenses =
            Math.max(
                dashboardToNumber(
                    profile.monthlyExpenses
                ),
                0
            );


        const commitments =
            Math.max(
                dashboardToNumber(
                    profile.monthlyCommitments
                ),
                0
            );


        /*
            لأن الواجهة الخامسة تجمع المصروفات
            في رقم واحد فقط، نقسم المصروفات
            الأساسية والترفيهية بنسب تحليلية.
        */

        const needsAmount =
            expenses *
            0.62;


        const luxuryAmount =
            expenses *
            0.28;


        const growthAmount =
            expenses *
            0.10;


        const commitmentsAmount =
            commitments;


        const total =
            needsAmount +
            luxuryAmount +
            growthAmount +
            commitmentsAmount;


        if (
            total <= 0
        ) {

            return {

                needsAmount:
                    0,

                luxuryAmount:
                    0,

                commitmentsAmount:
                    0,

                growthAmount:
                    0,

                total:
                    0,

                needsPercentage:
                    0,

                luxuryPercentage:
                    0,

                commitmentsPercentage:
                    0,

                growthPercentage:
                    0

            };

        }


        return {

            needsAmount:
                needsAmount,

            luxuryAmount:
                luxuryAmount,

            commitmentsAmount:
                commitmentsAmount,

            growthAmount:
                growthAmount,

            total:
                total,

            needsPercentage:
                (
                    needsAmount /
                    total
                ) *
                100,

            luxuryPercentage:
                (
                    luxuryAmount /
                    total
                ) *
                100,

            commitmentsPercentage:
                (
                    commitmentsAmount /
                    total
                ) *
                100,

            growthPercentage:
                (
                    growthAmount /
                    total
                ) *
                100

        };

    }


    /* =========================================
       إنشاء تاريخ مالي تفاعلي
    ========================================= */

    function createBalanceHistory(
        profile,
        monthCount
    ) {

        const income =
            Math.max(
                dashboardToNumber(
                    profile.monthlyIncome
                ),
                0
            );


        const expenses =
            Math.max(
                dashboardToNumber(
                    profile.monthlyExpenses
                ),
                0
            );


        const commitments =
            Math.max(
                dashboardToNumber(
                    profile.monthlyCommitments
                ),
                0
            );


        const monthlyRemaining =
            income -
            expenses -
            commitments;


        const allMonths = [
            "يناير",
            "فبراير",
            "مارس",
            "أبريل",
            "مايو",
            "يونيو",
            "يوليو",
            "أغسطس",
            "سبتمبر",
            "أكتوبر",
            "نوفمبر",
            "ديسمبر"
        ];


        const numberOfMonths =
            Math.max(
                1,
                Math.min(
                    Number(
                        monthCount
                    ) || 12,
                    12
                )
            );


        const labels =
            allMonths.slice(
                12 -
                numberOfMonths
            );


        /*
            هذا اتجاه بصري تقديري للواجهة الأمامية،
            مبني على القيم الحالية التي أدخلها المستخدم.
            ليس سجل معاملات حقيقيًا من البنك.
        */

        const referenceValue =
            Math.max(
                income,
                expenses +
                commitments,
                1000
            );


        const values =
            labels.map(
                function (
                    month,
                    index
                ) {

                    const progress =
                        labels.length > 1
                            ? index /
                            (
                                labels.length -
                                1
                            )
                            : 1;


                    const wave =
                        Math.sin(
                            index *
                            1.35
                        ) *
                        referenceValue *
                        0.07;


                    const trend =
                        monthlyRemaining *
                        progress *
                        0.40;


                    const startingPoint =
                        Math.max(
                            income *
                            0.72,
                            0
                        );


                    return Math.max(
                        Math.round(
                            startingPoint +
                            wave +
                            trend
                        ),
                        0
                    );

                }
            );


        /*
            آخر نقطة تمثل الرصيد المتاح الحالي.
        */

        values[
            values.length -
            1
        ] =
            Math.max(
                monthlyRemaining,
                0
            );


        return {

            labels:
                labels,

            values:
                values

        };

    }


    /* =========================================
       إنشاء الرسم الخطي
    ========================================= */

    function createBalanceLineChart(
        profile,
        monthCount
    ) {

        if (
            !balanceLineCanvas
        ) {

            return;

        }


        if (
            typeof Chart ===
            "undefined"
        ) {

            console.error(
                "مكتبة Chart.js غير محملة. تأكدي من إضافتها داخل head."
            );

            return;

        }


        const history =
            createBalanceHistory(
                profile,
                monthCount
            );


        if (
            balanceLineChart
        ) {

            balanceLineChart.destroy();

        }


        const context =
            balanceLineCanvas.getContext(
                "2d"
            );


        const gradient =
            context.createLinearGradient(
                0,
                0,
                0,
                180
            );


        gradient.addColorStop(
            0,
            "rgba(106, 174, 247, 0.36)"
        );


        gradient.addColorStop(
            1,
            "rgba(106, 174, 247, 0)"
        );


        balanceLineChart =
            new Chart(
                balanceLineCanvas,
                {

                    type:
                        "line",

                    data: {

                        labels:
                            history.labels,

                        datasets: [
                            {

                                label:
                                    "الرصيد",

                                data:
                                    history.values,

                                borderColor:
                                    "rgba(151, 199, 255, 0.88)",

                                backgroundColor:
                                    gradient,

                                borderWidth:
                                    2.4,

                                fill:
                                    true,

                                tension:
                                    0.42,

                                pointRadius:
                                    0,

                                pointHoverRadius:
                                    6,

                                pointHoverBackgroundColor:
                                    "#ffffff",

                                pointHoverBorderColor:
                                    "#23b8ae",

                                pointHoverBorderWidth:
                                    3

                            }
                        ]

                    },

                    options: {

                        responsive:
                            true,

                        maintainAspectRatio:
                            false,

                        interaction: {

                            intersect:
                                false,

                            mode:
                                "index"

                        },

                        animation: {

                            duration:
                                1250,

                            easing:
                                "easeOutQuart"

                        },

                        plugins: {

                            legend: {

                                display:
                                    false

                            },

                            tooltip: {

                                enabled:
                                    true,

                                displayColors:
                                    false,

                                backgroundColor:
                                    "rgba(5, 19, 43, 0.95)",

                                titleColor:
                                    "#ffffff",

                                bodyColor:
                                    "#ffffff",

                                padding:
                                    13,

                                cornerRadius:
                                    12,

                                callbacks: {

                                    label:
                                        function (
                                            context
                                        ) {

                                            return (
                                                dashboardFormatNumber(
                                                    context.raw
                                                ) +
                                                " SAR"
                                            );

                                        }

                                }

                            }

                        },

                        scales: {

                            x: {

                                display:
                                    false,

                                grid: {

                                    display:
                                        false

                                }

                            },

                            y: {

                                display:
                                    false,

                                beginAtZero:
                                    true,

                                grid: {

                                    display:
                                        false

                                }

                            }

                        }

                    }

                }
            );

    }


    /* =========================================
       إنشاء الرسم الدائري
    ========================================= */

    function createSpendingDonutChart(
        profile
    ) {

        if (
            !spendingDonutCanvas
        ) {

            return;

        }


        if (
            typeof Chart ===
            "undefined"
        ) {

            console.error(
                "مكتبة Chart.js غير محملة."
            );

            return;

        }


        const categories =
            calculateSpendingCategories(
                profile
            );


        if (
            spendingDonutChart
        ) {

            spendingDonutChart.destroy();

        }


        spendingDonutChart =
            new Chart(
                spendingDonutCanvas,
                {

                    type:
                        "doughnut",

                    data: {

                        labels: [
                            "الاحتياجات الأساسية",
                            "الكماليات",
                            "الالتزامات المالية",
                            "النمو والعطاء"
                        ],

                        datasets: [
                            {

                                data: [
                                    categories.needsAmount,
                                    categories.luxuryAmount,
                                    categories.commitmentsAmount,
                                    categories.growthAmount
                                ],

                                backgroundColor: [
                                    "#173c7e",
                                    "#8176df",
                                    "#d9dadd",
                                    "#15b7aa"
                                ],

                                borderWidth:
                                    0,

                                borderRadius:
                                    5,

                                spacing:
                                    3,

                                hoverOffset:
                                    14

                            }
                        ]

                    },

                    options: {

                        responsive:
                            true,

                        maintainAspectRatio:
                            false,

                        cutout:
                            "62%",

                        interaction: {

                            intersect:
                                true,

                            mode:
                                "nearest"

                        },

                        animation: {

                            animateRotate:
                                true,

                            animateScale:
                                true,

                            duration:
                                1350,

                            easing:
                                "easeOutQuart"

                        },

                        plugins: {

                            legend: {

                                display:
                                    false

                            },

                            tooltip: {

                                displayColors:
                                    false,

                                backgroundColor:
                                    "rgba(5, 19, 43, 0.95)",

                                titleColor:
                                    "#ffffff",

                                bodyColor:
                                    "#ffffff",

                                padding:
                                    13,

                                cornerRadius:
                                    12,

                                callbacks: {

                                    label:
                                        function (
                                            context
                                        ) {

                                            const value =
                                                Number(
                                                    context.raw ||
                                                    0
                                                );


                                            const percentage =
                                                categories.total > 0
                                                    ? (
                                                        value /
                                                        categories.total
                                                    ) *
                                                    100
                                                    : 0;


                                            return (
                                                context.label +
                                                ": " +
                                                dashboardFormatNumber(
                                                    value
                                                ) +
                                                " SAR (" +
                                                dashboardFormatPercent(
                                                    percentage
                                                ) +
                                                "%)"
                                            );

                                        }

                                }

                            }

                        }

                    }

                }
            );


        if (
            donutTotal
        ) {

            donutTotal.textContent =
                dashboardFormatNumber(
                    categories.total
                );

        }


        if (
            needsPercentage
        ) {

            needsPercentage.textContent =
                dashboardFormatPercent(
                    categories.needsPercentage
                ) +
                "%";

        }


        if (
            luxuryPercentage
        ) {

            luxuryPercentage.textContent =
                dashboardFormatPercent(
                    categories.luxuryPercentage
                ) +
                "%";

        }


        if (
            commitmentPercentage
        ) {

            commitmentPercentage.textContent =
                dashboardFormatPercent(
                    categories.commitmentsPercentage
                ) +
                "%";

        }


        if (
            growthPercentage
        ) {

            growthPercentage.textContent =
                dashboardFormatPercent(
                    categories.growthPercentage
                ) +
                "%";

        }

    }


    /* =========================================
       تحديث الداشبورد
    ========================================= */

    function renderDashboard(
        profile
    ) {

        if (
            !profile
        ) {

            return;

        }


        currentDashboardProfile =
            profile;


        const income =
            Math.max(
                dashboardToNumber(
                    profile.monthlyIncome
                ),
                0
            );


        const expenses =
            Math.max(
                dashboardToNumber(
                    profile.monthlyExpenses
                ),
                0
            );


        const commitments =
            Math.max(
                dashboardToNumber(
                    profile.monthlyCommitments
                ),
                0
            );


        const remaining =
            income -
            expenses -
            commitments;


        const savingRate =
            income > 0
                ? (
                    remaining /
                    income
                ) *
                100
                : 0;


        const safeSavingRate =
            Math.max(
                savingRate,
                0
            );


        const goalInformation =
            getGoalInformation(
                profile
            );


        /*
            التقدم التقديري نحو الهدف مبني على
            الفائض الشهري مضروبًا في 12 شهرًا.
        */

        const yearlyPotentialSaving =
            Math.max(
                remaining,
                0
            ) *
            12;


        const goalProgress =
            goalInformation.target > 0
                ? Math.min(
                    (
                        yearlyPotentialSaving /
                        goalInformation.target
                    ) *
                    100,
                    100
                )
                : 0;


        const customerName =
            getDashboardCustomerName(
                profile
            );


        if (
            dashboardWelcome
        ) {

            dashboardWelcome.textContent =
                "👋 أهلًا " +
                customerName;

        }


        if (
            dashboardIncome
        ) {

            dashboardIncome.textContent =
                dashboardFormatNumber(
                    income
                );

        }


        if (
            dashboardExpenses
        ) {

            dashboardExpenses.textContent =
                dashboardFormatNumber(
                    expenses
                );

        }


        if (
            dashboardSavingRate
        ) {

            dashboardSavingRate.textContent =
                dashboardFormatPercent(
                    safeSavingRate
                );

        }


        if (
            dashboardGoalProgress
        ) {

            dashboardGoalProgress.textContent =
                Math.round(
                    goalProgress
                );

        }


        if (
            goalProgressBar
        ) {

            requestAnimationFrame(
                function () {

                    goalProgressBar.style.width =
                        goalProgress +
                        "%";

                }
            );

        }


        if (
            dashboardGoalAmount
        ) {

            dashboardGoalAmount.textContent =
                goalInformation.title +
                " • " +
                dashboardFormatNumber(
                    goalInformation.target
                ) +
                " SAR";

        }


        if (
            availableBalance
        ) {

            availableBalance.textContent =
                dashboardFormatNumber(
                    Math.abs(
                        remaining
                    )
                );

        }


        if (
            balanceChange
        ) {

            if (
                remaining > 0
            ) {

                balanceChange.textContent =
                    "↑ لديك فائض شهري بقيمة " +
                    dashboardFormatNumber(
                        remaining
                    ) +
                    " SAR";


                balanceChange.classList.remove(
                    "negative-balance"
                );

            } else if (
                remaining < 0
            ) {

                balanceChange.textContent =
                    "↓ لديك عجز شهري بقيمة " +
                    dashboardFormatNumber(
                        Math.abs(
                            remaining
                        )
                    ) +
                    " SAR";


                balanceChange.classList.add(
                    "negative-balance"
                );

            } else {

                balanceChange.textContent =
                    "دخلك يساوي مصروفاتك والتزاماتك";


                balanceChange.classList.remove(
                    "negative-balance"
                );

            }

        }


        createBalanceLineChart(
            profile,
            Number(
                dashboardPeriodSelect?.value ||
                12
            )
        );


        createSpendingDonutChart(
            profile
        );

    }


    /* =========================================
       فتح الواجهة السادسة
    ========================================= */

    /* =========================================
       Dashboard v2 — بيانات التوقع المالي
    ========================================= */

    const DB_FORECAST = {
        6: {
            labels: ["يوليو","أغسطس","سبتمبر","أكتوبر","نوفمبر","ديسمبر"],
            income:   [85000, 87000, 86000, 89000, 91000, 93000],
            expenses: [60000, 62000, 58000, 63000, 65000, 61000],
            net:      [25000, 25000, 28000, 26000, 26000, 32000]
        },
        12: {
            labels: ["يوليو","أغسطس","سبتمبر","أكتوبر","نوفمبر","ديسمبر",
                     "يناير","فبراير","مارس","أبريل","مايو","يونيو"],
            income:   [85000,87000,86000,89000,91000,93000,88000,90000,92000,94000,96000,98000],
            expenses: [60000,62000,58000,63000,65000,61000,59000,64000,62000,60000,63000,66000],
            net:      [25000,25000,28000,26000,26000,32000,29000,26000,30000,34000,33000,32000]
        }
    };

    let dbForecastChartInstance = null;

    function buildForecastChart(months) {

        const canvas = document.getElementById("dbForecastChart");
        if (!canvas) { return; }

        if (dbForecastChartInstance) {
            dbForecastChartInstance.destroy();
        }

        const data = DB_FORECAST[months] || DB_FORECAST[12];

        dbForecastChartInstance = new Chart(canvas, {
            type: "line",
            data: {
                labels: data.labels,
                datasets: [
                    {
                        label: "الدخل المتوقع",
                        data: data.income,
                        borderColor: "#4B7BE5",
                        backgroundColor: "rgba(75,123,229,0.07)",
                        borderWidth: 2.2,
                        pointRadius: 3,
                        pointBackgroundColor: "#4B7BE5",
                        tension: 0.4,
                        fill: false
                    },
                    {
                        label: "المصروفات المتوقعة",
                        data: data.expenses,
                        borderColor: "#EF4444",
                        backgroundColor: "rgba(239,68,68,0.05)",
                        borderWidth: 2.2,
                        pointRadius: 3,
                        pointBackgroundColor: "#EF4444",
                        tension: 0.4,
                        fill: false
                    },
                    {
                        label: "صافي التدفق النقدي",
                        data: data.net,
                        borderColor: "#22C55E",
                        backgroundColor: "rgba(34,197,94,0.07)",
                        borderWidth: 2.2,
                        pointRadius: 3,
                        pointBackgroundColor: "#22C55E",
                        tension: 0.4,
                        fill: false
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                animation: { duration: 900, easing: "easeInOutQuart" },
                interaction: { mode: "index", intersect: false },
                plugins: {
                    legend: { display: false },
                    tooltip: {
                        rtl: true,
                        bodyFont: { family: "Bahij, sans-serif", size: 12 },
                        titleFont: { family: "Bahij, sans-serif", size: 12 },
                        callbacks: {
                            label: function(ctx) {
                                return " " + ctx.dataset.label + ": " +
                                    Number(ctx.raw).toLocaleString("ar-SA") + " SAR";
                            }
                        }
                    }
                },
                scales: {
                    x: {
                        grid: { display: false },
                        ticks: {
                            font: { family: "Bahij, sans-serif", size: 10 },
                            color: "#94A3B8",
                            maxRotation: 0
                        },
                        border: { display: false }
                    },
                    y: {
                        grid: { color: "rgba(0,0,0,0.05)" },
                        ticks: {
                            font: { family: "Bahij, sans-serif", size: 10 },
                            color: "#94A3B8",
                            callback: function(v) {
                                return (v / 1000).toFixed(0) + "K SAR";
                            }
                        },
                        border: { display: false }
                    }
                }
            }
        });

    }


    function animateHealthCircle() {

        const circle = document.getElementById("dbCircleFill");
        if (!circle) { return; }

        const score = 87;
        const radius = 50;
        const circumference = 2 * Math.PI * radius;
        const offset = circumference - (score / 100) * circumference;

        circle.style.strokeDasharray = circumference;
        circle.style.strokeDashoffset = circumference;

        requestAnimationFrame(function() {
            requestAnimationFrame(function() {
                circle.style.strokeDashoffset = offset;
            });
        });

    }


    function animateHealthBars() {

        const bars = document.querySelectorAll(".db-bar-fill");
        bars.forEach(function(bar, i) {
            const pct = bar.getAttribute("data-pct") || "0";
            window.setTimeout(function() {
                bar.style.width = pct + "%";
            }, i * 120 + 300);
        });

    }


    window.initDashboardV2 = function initDashboardV2() {

        animateHealthCircle();
        animateHealthBars();
        buildForecastChart(12);

        /* Period tabs */
        const periodTabs = document.querySelectorAll(".db-period-tab");
        periodTabs.forEach(function(tab) {
            tab.addEventListener("click", function() {
                periodTabs.forEach(function(t) {
                    t.classList.remove("active");
                    t.setAttribute("aria-selected", "false");
                });
                tab.classList.add("active");
                tab.setAttribute("aria-selected", "true");
            });
        });

        /* Forecast select */
        const forecastSelect = document.getElementById("dbForecastSelect");
        if (forecastSelect) {
            forecastSelect.addEventListener("change", function() {
                buildForecastChart(Number(forecastSelect.value));
            });
        }

    }


    /* =========================================
       مستمع حدث الانتقال من OTP للداشبورد
    ========================================= */

    document.addEventListener("namaa:dashboardOpen", function () {
        initDashboardV2();
    });


    /* =========================================
       فتح شاشة الداشبورد
    ========================================= */

    function openDashboardScreen(
        profile
    ) {

        renderDashboard(
            profile
        );


        financialSetupScreen.classList.add(
            "leaving"
        );


        window.setTimeout(
            function () {

                financialSetupScreen.classList.remove(
                    "active",
                    "loaded",
                    "leaving"
                );


                financialSetupScreen.setAttribute(
                    "aria-hidden",
                    "true"
                );


                dashboardScreen.classList.add(
                    "active"
                );


                dashboardScreen.setAttribute(
                    "aria-hidden",
                    "false"
                );


                dashboardScreen.scrollTop =
                    0;


                requestAnimationFrame(
                    function () {

                        requestAnimationFrame(
                            function () {

                                dashboardScreen.classList.add(
                                    "loaded"
                                );


                                /*
                                    تهيئة الداشبورد v2 بعد ظهور الشاشة
                                */
                                initDashboardV2();

                                if (
                                    balanceLineChart
                                ) {

                                    balanceLineChart.resize();

                                }


                                if (
                                    spendingDonutChart
                                ) {

                                    spendingDonutChart.resize();

                                }

                            }
                        );

                    }
                );

            },
            550
        );

    }


    /* =========================================
       الانتقال من الخامسة إلى السادسة
    ========================================= */

    financialSetupForm.addEventListener(
        "submit",
        function () {

            /*
                مستمع الإرسال القديم يحفظ البيانات أولًا،
                لذلك ننتظر اكتمال حركة زر التحليل.
            */

            window.setTimeout(
                function () {

                    const savedProfile =
                        getSavedFinancialProfile();


                    if (
                        !savedProfile
                    ) {

                        return;

                    }


                    openDashboardScreen(
                        savedProfile
                    );

                },
                1180
            );

        }
    );


    /* =========================================
       تغيير فترة الرسم
    ========================================= */

    if (
        dashboardPeriodSelect
    ) {

        dashboardPeriodSelect.addEventListener(
            "change",
            function () {

                if (
                    !currentDashboardProfile
                ) {

                    return;

                }


                createBalanceLineChart(
                    currentDashboardProfile,
                    Number(
                        dashboardPeriodSelect.value
                    )
                );

            }
        );

    }


    /* =========================================
       زر تحليل السلوك المالي
    ========================================= */

    if (
        behaviorAnalysisButton
    ) {

        behaviorAnalysisButton.addEventListener(
            "click",
            function () {

                behaviorAnalysisButton.classList.add(
                    "loading"
                );


                behaviorAnalysisButton.disabled =
                    true;


                window.setTimeout(
                    function () {

                        behaviorAnalysisButton.classList.remove(
                            "loading"
                        );


                        behaviorAnalysisButton.disabled =
                            false;


                        if (predictionScreen) {

                            openScreen(
                                dashboardScreen,
                                predictionScreen
                            );


                            window.setTimeout(
                                function () {
                                    initPredictionScreen();
                                },
                                620
                            );

                        }

                    },
                    900
                );

            }
        );

    }


    /* =========================================
       الواجهة السابعة: التنبؤ المالي
    ========================================= */

    let predictionChart =
        null;

    let predActivePeriod =
        24;

    let predActiveYears =
        1;

    let predActiveAmount =
        500;

    let predInitialized =
        false;

    /* بيانات الرصيد الشهري الفعلي من Excel */

    let predMonthlyActual =
        null;


    function initPredictionScreen() {

        const profile =
            getSavedFinancialProfile();


        if (!profile) {
            return;
        }


        /* تفعيل تبويبات الفترة */

        const tabs =
            document.querySelectorAll(
                ".pred-tab"
            );


        tabs.forEach(function (tab) {

            /* إزالة المستمعين القديمة بنسخ العنصر */
            const fresh =
                tab.cloneNode(true);

            tab.parentNode.replaceChild(
                fresh,
                tab
            );

        });


        document
            .querySelectorAll(".pred-tab")
            .forEach(function (tab) {

                tab.addEventListener(
                    "click",
                    function () {

                        document
                            .querySelectorAll(".pred-tab")
                            .forEach(function (t) {
                                t.classList.remove("active");
                                t.setAttribute("aria-selected", "false");
                            });


                        tab.classList.add("active");

                        tab.setAttribute(
                            "aria-selected",
                            "true"
                        );


                        predActivePeriod =
                            parseInt(
                                tab.dataset.months,
                                10
                            );


                        updatePredictionData(
                            profile
                        );

                    }
                );

            });


        /* تفعيل pills سنوات الاستثمار */

        document
            .querySelectorAll(
                "#predYearPills .pred-pill"
            )
            .forEach(function (pill) {

                const fresh =
                    pill.cloneNode(true);

                pill.parentNode.replaceChild(
                    fresh,
                    pill
                );

            });


        document
            .querySelectorAll(
                "#predYearPills .pred-pill"
            )
            .forEach(function (pill) {

                pill.addEventListener(
                    "click",
                    function () {

                        document
                            .querySelectorAll(
                                "#predYearPills .pred-pill"
                            )
                            .forEach(function (p) {
                                p.classList.remove("active");
                            });


                        pill.classList.add("active");


                        predActiveYears =
                            parseInt(
                                pill.dataset.years,
                                10
                            );


                        updateInvestmentNote(
                            profile
                        );

                        renderPredictionChart(
                            profile,
                            predActivePeriod
                        );

                    }
                );

            });


        /* تفعيل pills المبلغ */

        document
            .querySelectorAll(
                "#predAmountPills .pred-pill"
            )
            .forEach(function (pill) {

                const fresh =
                    pill.cloneNode(true);

                pill.parentNode.replaceChild(
                    fresh,
                    pill
                );

            });


        document
            .querySelectorAll(
                "#predAmountPills .pred-pill"
            )
            .forEach(function (pill) {

                pill.addEventListener(
                    "click",
                    function () {

                        document
                            .querySelectorAll(
                                "#predAmountPills .pred-pill"
                            )
                            .forEach(function (p) {
                                p.classList.remove("active");
                            });


                        pill.classList.add("active");


                        predActiveAmount =
                            parseInt(
                                pill.dataset.amount,
                                10
                            );


                        const customInput =
                            document.getElementById(
                                "predCustomAmount"
                            );


                        if (customInput) {
                            customInput.value =
                                "";
                        }


                        updateInvestmentNote(
                            profile
                        );

                        renderPredictionChart(
                            profile,
                            predActivePeriod
                        );

                    }
                );

            });


        /* مبلغ آخر */

        const customInput =
            document.getElementById(
                "predCustomAmount"
            );


        if (customInput) {

            customInput.addEventListener(
                "input",
                function () {

                    const val =
                        parseFloat(
                            customInput.value
                        );


                    if (
                        !isNaN(val) &&
                        val > 0
                    ) {

                        predActiveAmount =
                            val;


                        document
                            .querySelectorAll(
                                "#predAmountPills .pred-pill"
                            )
                            .forEach(function (p) {
                                p.classList.remove("active");
                            });


                        updateInvestmentNote(
                            profile
                        );

                        renderPredictionChart(
                            profile,
                            predActivePeriod
                        );

                    }

                }
            );

        }


        /* تغيير العائد الاستثماري */

        const returnSelect =
            document.getElementById(
                "predReturnSelect"
            );


        if (returnSelect) {

            returnSelect.addEventListener(
                "change",
                function () {

                    updateInvestmentNote(
                        profile
                    );

                    renderPredictionChart(
                        profile,
                        predActivePeriod
                    );

                }
            );

        }


        /* زر CTA */

        const ctaBtn =
            document.getElementById(
                "predCtaButton"
            );


        if (ctaBtn) {

            ctaBtn.addEventListener(
                "click",
                function () {

                    ctaBtn.classList.add(
                        "loading"
                    );


                    window.setTimeout(
                        function () {
                            ctaBtn.classList.remove(
                                "loading"
                            );
                        },
                        1400
                    );

                }
            );

        }


        /* بيانات Excel مربوطة في الكود — لا واجهة رفع */


    /* =========================================
       تحليل ملف Excel نماء
    ========================================= */

    function parseNamaaExcel(workbook) {

        const hasClients =
            workbook.SheetNames.includes(
                "بيانات العملاء"
            );

        if (!hasClients) {
            return null;
        }

        const clientSheet =
            workbook.Sheets["بيانات العملاء"];

        const clientRows =
            XLSX.utils.sheet_to_json(
                clientSheet,
                { header: 1 }
            );

        /* صف 0: عنوان، صف 1: رؤوس، صف 2+: بيانات */
        const clients =
            clientRows.slice(2).filter(
                function (r) {
                    return (
                        r[0] &&
                        String(r[0]).startsWith("C")
                    );
                }
            );

        let transactions = [];

        if (
            workbook.SheetNames.includes(
                "المعاملات المالية"
            )
        ) {

            const txSheet =
                workbook.Sheets[
                    "المعاملات المالية"
                ];

            const txRows =
                XLSX.utils.sheet_to_json(
                    txSheet,
                    { header: 1 }
                );

            transactions =
                txRows.slice(2).filter(
                    function (r) {
                        return (
                            r[1] &&
                            String(r[1]).startsWith("C")
                        );
                    }
                );

        }

        return {
            clients: clients,
            transactions: transactions
        };

    }


    /* =========================================
       عرض قائمة العملاء للاختيار
    ========================================= */

    function showClientSelector(
        clients,
        transactions
    ) {

        const selector =
            document.getElementById(
                "predClientSelector"
            );

        const list =
            document.getElementById(
                "predClientList"
            );

        const countEl =
            document.getElementById(
                "predCsCount"
            );

        if (!selector || !list) {
            return;
        }

        if (countEl) {
            countEl.textContent =
                clients.length + " عميل";
        }

        list.innerHTML = "";

        clients.forEach(function (client) {

            const id      = client[0]; /* C001 */
            const name    = client[1];
            const age     = client[2];
            const city    = client[4];
            const salary  = Number(client[5]) || 0;
            const behavior = client[14] || "";

            /* لون شارة السلوك */
            let behaviorCls = "beh-normal";

            if (behavior.includes("ممتاز")) {
                behaviorCls = "beh-excellent";
            } else if (behavior.includes("مدخر")) {
                behaviorCls = "beh-saver";
            } else if (
                behavior.includes("قرض") ||
                behavior.includes("دين")
            ) {
                behaviorCls = "beh-debt";
            } else if (
                behavior.includes("اندفاعي") ||
                behavior.includes("Zombie")
            ) {
                behaviorCls = "beh-impulsive";
            }

            const card =
                document.createElement("button");

            card.type = "button";
            card.className = "pred-client-card";

            card.innerHTML =
                '<div class="pred-cc-top">' +
                    '<span class="pred-cc-id">' +
                        id +
                    '</span>' +
                    '<span class="pred-cc-beh ' +
                        behaviorCls +
                    '">' +
                        behavior +
                    '</span>' +
                '</div>' +
                '<strong class="pred-cc-name">' +
                    name +
                '</strong>' +
                '<div class="pred-cc-meta">' +
                    '<span>' +
                        city + " · " + age + " سنة" +
                    '</span>' +
                    '<span class="pred-cc-salary">' +
                        salary.toLocaleString("en-US") +
                        " ريال/شهر" +
                    '</span>' +
                '</div>';

            card.addEventListener(
                "click",
                function () {

                    list
                        .querySelectorAll(
                            ".pred-client-card"
                        )
                        .forEach(function (c) {
                            c.classList.remove(
                                "selected"
                            );
                        });

                    card.classList.add(
                        "selected"
                    );

                    applyClientToScreen(
                        client,
                        transactions
                    );

                }
            );

            list.appendChild(card);

        });

        selector.hidden = false;

        window.setTimeout(
            function () {
                selector.scrollIntoView({
                    behavior: "smooth",
                    block: "nearest"
                });
            },
            200
        );

    }


    /* =========================================
       تطبيق بيانات العميل على الشاشة
    ========================================= */

    function applyClientToScreen(
        client,
        allTransactions
    ) {

        const id          = client[0];
        const name        = client[1];
        const salary      = Number(client[5])  || 0;
        const goalText    = client[7]          || "";
        const balance     = Number(client[8])  || 0;
        const installment = Number(client[10]) || 0;
        const savingsGoal = Number(client[11]) || 0;
        const emergency   = Number(client[12]) || 0;
        const totalDebt   = Number(client[9])  || 0;
        const behavior    = client[14]         || "";

        /* تحويل الهدف */
        const goalMap = {
            "شراء منزل":        "home",
            "التقاعد المبكر":   "investment",
            "تعليم الأبناء":    "education",
            "بناء صندوق طوارئ": "other",
            "الادخار العام":    "other",
            "سداد الديون":      "other",
            "بدء مشروع تجاري":  "investment",
            "السفر والترفيه":   "other"
        };

        const goal =
            goalMap[goalText] || "other";

        /* معاملات العميل فقط */
        const clientTxns =
            allTransactions.filter(
                function (r) {
                    return r[1] === id;
                }
            );

        /* متوسط الإنفاق الشهري (بدون قروض وادخار) */
        const totalNonLoan =
            clientTxns
                .filter(function (r) {
                    return (
                        r[5] === "سحب" &&
                        r[6] !== "قروض" &&
                        r[6] !== "ادخار"
                    );
                })
                .reduce(function (s, r) {
                    return s + (Number(r[7]) || 0);
                }, 0);

        const monthlyExpenses =
            Math.round(totalNonLoan / 12);

        /* بناء الملف الجديد */
        const newProfile = {
            customerIdentity:
                id + " — " + name,
            monthlyIncome:
                salary,
            monthlyExpenses:
                monthlyExpenses,
            monthlyCommitments:
                installment,
            goal:
                goal,
            otherGoal:
                goalText,
            remainingAmount:
                Math.max(
                    salary -
                    monthlyExpenses -
                    installment,
                    0
                ) * 24,
            currentBalance:
                balance,
            emergencyFund:
                emergency,
            totalDebt:
                totalDebt,
            behaviorPattern:
                behavior,
            savedAt:
                new Date().toISOString(),
            fromExcel:
                true
        };

        localStorage.setItem(
            "namaa-financial-profile",
            JSON.stringify(newProfile)
        );

        /* بناء الرسم البياني الشهري الفعلي */
        predMonthlyActual =
            buildMonthlyBalance(
                id,
                clientTxns,
                balance
            );

        /* تحديث الشاشة */
        updatePredictionData(newProfile);

        /* التمرير للبطاقات */
        window.setTimeout(function () {
            const grid =
                document.querySelector(
                    ".pred-summary-grid"
                );
            if (grid) {
                grid.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }
        }, 300);

    }


    /* =========================================
       بناء الرصيد الشهري الفعلي من المعاملات
    ========================================= */

    function buildMonthlyBalance(
        clientId,
        transactions,
        yearEndBalance
    ) {

        const monthly =
            new Array(12).fill(null).map(
                function () {
                    return {
                        deposits: 0,
                        withdrawals: 0
                    };
                }
            );

        transactions.forEach(function (r) {

            const month =
                excelDateToMonth(r[2]);

            if (month < 0 || month > 11) {
                return;
            }

            const amount = Number(r[7]) || 0;

            if (r[5] === "إيداع") {
                monthly[month].deposits +=
                    amount;
            } else if (r[5] === "سحب") {
                monthly[month].withdrawals +=
                    amount;
            }

        });

        const monthlyNet =
            monthly.map(function (m) {
                return m.deposits - m.withdrawals;
            });

        const totalNet =
            monthlyNet.reduce(
                function (s, v) { return s + v; },
                0
            );

        /* نعمل للخلف لإيجاد رصيد بداية السنة */
        const startBalance =
            yearEndBalance - totalNet;

        const balances = [];
        let running = startBalance;

        for (let i = 0; i < 12; i++) {
            running += monthlyNet[i];
            balances.push(Math.round(running));
        }

        return balances;

    }


    /* =========================================
       تحويل تاريخ Excel لرقم الشهر (0-11)
    ========================================= */

    function excelDateToMonth(dateVal) {

        if (!dateVal) {
            return -1;
        }

        /* رقم سريالي Excel */
        if (typeof dateVal === "number") {
            const jsDate =
                new Date(
                    (dateVal - 25569) *
                    86400 *
                    1000
                );
            return jsDate.getUTCMonth();
        }

        /* نص مثل "2024-01-03" */
        if (typeof dateVal === "string") {
            const parts =
                dateVal.split("-");
            if (parts.length >= 2) {
                const m =
                    parseInt(parts[1], 10) - 1;
                if (m >= 0 && m <= 11) {
                    return m;
                }
            }
            const d = new Date(dateVal);
            if (!isNaN(d)) {
                return d.getMonth();
            }
        }

        return -1;

    }


        /* عرض البيانات الأولية */

        updatePredictionData(profile);

    }


    /* =========================================
       حساب وعرض بيانات التنبؤ
    ========================================= */

    function updatePredictionData(profile) {

        if (!profile) {
            return;
        }


        const income =
            dashboardToNumber(
                profile.monthlyIncome
            );

        const expenses =
            dashboardToNumber(
                profile.monthlyExpenses
            );

        const commitments =
            dashboardToNumber(
                profile.monthlyCommitments
            );

        const monthlySaving =
            Math.max(
                income - expenses - commitments,
                0
            );

        const months =
            predActivePeriod;


        /* الرصيد المتوقع */

        const expectedBalance =
            monthlySaving * months;

        const balanceEl =
            document.getElementById(
                "predExpectedBalance"
            );

        if (balanceEl) {
            balanceEl.textContent =
                dashboardFormatNumber(
                    expectedBalance
                ) + " SAR";
        }


        const labelEl =
            document.getElementById(
                "predBalanceLabel"
            );

        if (labelEl) {
            labelEl.textContent =
                "الرصيد المتوقع في " +
                months +
                " شهر";
        }


        /* نسبة الادخار في التاج */

        const savingRate =
            income > 0
                ? (
                    (monthlySaving / income) *
                    100
                ).toFixed(1)
                : "0.0";

        const tagText =
            document.getElementById(
                "predBalanceTagText"
            );

        if (tagText) {
            tagText.textContent =
                "+" + savingRate + "% عن اليوم";
        }

        const tag =
            document.getElementById(
                "predBalanceTag"
            );

        if (tag) {
            tag.className =
                "pred-card-tag " +
                (
                    monthlySaving >= 0
                        ? "pred-tag-up"
                        : "pred-tag-down"
                );
        }


        /* متوسط الادخار */

        const avgEl =
            document.getElementById(
                "predAvgSaving"
            );

        if (avgEl) {
            avgEl.textContent =
                dashboardFormatNumber(
                    monthlySaving
                );
        }


        /* حلقة تحقيق الهدف */

        const goalTarget =
            getPredGoalTarget(profile);

        const savedAmount =
            monthlySaving * months;

        const goalPct =
            goalTarget > 0
                ? Math.min(
                    (savedAmount / goalTarget) *
                    100,
                    100
                )
                : 0;

        const goalPctEl =
            document.getElementById(
                "predGoalPercent"
            );

        if (goalPctEl) {
            goalPctEl.textContent =
                Math.round(goalPct) + " %";
        }

        const ring =
            document.getElementById(
                "predGoalRing"
            );

        if (ring) {
            ring.setAttribute(
                "stroke-dasharray",
                goalPct.toFixed(1) +
                " " +
                (100 - goalPct).toFixed(1)
            );
        }

        const monthsToGoal =
            monthlySaving > 0
                ? Math.ceil(
                    goalTarget /
                    monthlySaving
                )
                : 0;

        const monthsEl =
            document.getElementById(
                "predGoalMonths"
            );

        if (monthsEl) {
            monthsEl.textContent =
                monthsToGoal > 0
                    ? "خلال " +
                    monthsToGoal +
                    " شهر"
                    : "—";
        }


        /* التصنيف المالي */

        const ratingMap = [
            { min: 30, label: "ممتاز",    cls: "rating-excellent" },
            { min: 20, label: "جيد جداً", cls: "rating-very-good" },
            { min: 10, label: "جيد",      cls: "rating-good"      },
            { min: 5,  label: "مقبول",    cls: "rating-fair"      },
            { min: 0,  label: "ضعيف",     cls: "rating-poor"      }
        ];

        const sr =
            income > 0
                ? (monthlySaving / income) * 100
                : 0;

        const match =
            ratingMap.find(
                function (r) {
                    return sr >= r.min;
                }
            ) || ratingMap[ratingMap.length - 1];

        const ratingBadge =
            document.getElementById(
                "predRatingBadge"
            );

        if (ratingBadge) {
            ratingBadge.textContent =
                match.label;

            ratingBadge.className =
                "pred-rating-badge " +
                match.cls;
        }


        /* تحديث الرسم والملاحظة */

        updateInvestmentNote(profile);

        renderPredictionChart(
            profile,
            months
        );

    }


    function getPredGoalTarget(profile) {

        const goals = {
            home:       150000,
            education:  80000,
            investment: 100000,
            other:      50000
        };

        return goals[profile.goal] ||
            goals.home;

    }


    function updateInvestmentNote(profile) {

        const returnSelect =
            document.getElementById(
                "predReturnSelect"
            );

        const annualRate =
            returnSelect
                ? parseFloat(
                    returnSelect.value
                )
                : 0.05;

        const monthlyRate =
            annualRate / 12;

        const totalMonths =
            predActiveYears * 12;

        const monthlyInvest =
            predActiveAmount;

        let futureValue;

        if (monthlyRate > 0) {

            futureValue =
                monthlyInvest *
                (
                    Math.pow(
                        1 + monthlyRate,
                        totalMonths
                    ) -
                    1
                ) /
                monthlyRate;

        } else {

            futureValue =
                monthlyInvest * totalMonths;

        }


        const yearsLabel =
            predActiveYears === 1
                ? "سنة واحدة"
                : predActiveYears + " سنوات";

        const noteEl =
            document.getElementById(
                "predChartNote"
            );

        if (noteEl) {
            noteEl.textContent =
                "القيمة المتوقعة بعد " +
                yearsLabel +
                " : " +
                dashboardFormatNumber(
                    futureValue
                ) +
                " ريال";
        }

    }


    function renderPredictionChart(
        profile,
        months
    ) {

        const canvas =
            document.getElementById(
                "predictionLineChart"
            );

        if (
            !canvas ||
            typeof Chart === "undefined"
        ) {
            return;
        }

        /* تسجيل ChartDataLabels */
        if (
            typeof ChartDataLabels !==
            "undefined" &&
            !Chart.registry.plugins.get(
                "datalabels"
            )
        ) {
            Chart.register(ChartDataLabels);
        }

        /* ── حساب الادخار الشهري ── */
        const income =
            dashboardToNumber(
                profile.monthlyIncome
            );
        const expenses =
            dashboardToNumber(
                profile.monthlyExpenses
            );
        const commitments =
            dashboardToNumber(
                profile.monthlyCommitments
            );
        const monthlySaving =
            Math.max(
                income - expenses - commitments,
                0
            );

        const returnSelect =
            document.getElementById(
                "predReturnSelect"
            );
        const annualRate =
            returnSelect
                ? parseFloat(returnSelect.value)
                : 0.05;
        const monthlyRate = annualRate / 12;

        const allMonths = [
            "يناير",  "فبراير", "مارس",
            "أبريل",  "مايو",   "يونيو",
            "يوليو",  "أغسطس",  "سبتمبر",
            "أكتوبر", "نوفمبر", "ديسمبر"
        ];

        /* ── بناء بيانات النقاط ── */
        const labels        = [];
        const values        = [];
        const isActual      = []; /* true = بيانات حقيقية من Excel */

        if (
            predMonthlyActual &&
            predMonthlyActual.length === 12
        ) {
            for (let i = 0; i < 12; i++) {
                labels.push(allMonths[i]);
                values.push(predMonthlyActual[i]);
                isActual.push(true);
            }
            if (months > 12) {
                let rv = predMonthlyActual[11];
                for (let i = 12; i < months; i++) {
                    labels.push(allMonths[i % 12]);
                    rv = rv * (1 + monthlyRate) +
                         monthlySaving;
                    values.push(Math.round(rv));
                    isActual.push(false);
                }
            }
        } else {
            let acc = 0;
            for (let i = 0; i < months; i++) {
                labels.push(allMonths[i % 12]);
                acc = acc * (1 + monthlyRate) +
                      monthlySaving;
                values.push(Math.round(acc));
                isActual.push(false);
            }
        }

        /* ── نقطة عرض التسمية: كل شهر إذا ≤12، وإلا كل 3 ── */
        const labelStep =
            months <= 12 ? 1 :
            months <= 24 ? 2 : 3;

        /* ── ألوان النقاط ── */
        const ptBg = values.map(function (_, i) {
            return isActual[i]
                ? "#23b8ae"
                : "rgba(35,184,174,0.65)";
        });
        const ptRadius = values.map(function (_, i) {
            return i % labelStep === 0 ? 5.5 : 3.5;
        });

        /* ── تدمير الرسم القديم ── */
        if (predictionChart) {
            predictionChart.destroy();
            predictionChart = null;
        }

        /* ── الـ Canvas context ── */
        const ctx = canvas.getContext("2d");

        /* ── تدرج الخلفية ── */
        const chartH =
            canvas.parentElement
                ? canvas.parentElement.offsetHeight
                : 280;
        const grad =
            ctx.createLinearGradient(0, 0, 0, chartH);
        grad.addColorStop(0,   "rgba(35,184,174,0.28)");
        grad.addColorStop(0.6, "rgba(35,184,174,0.08)");
        grad.addColorStop(1,   "rgba(35,184,174,0)");

        /* ── plugin crosshair مخصص ── */
        const crosshairPlugin = {
            id: "predCrosshair",
            afterDraw: function (chart) {
                const active =
                    chart.tooltip &&
                    chart.tooltip._active &&
                    chart.tooltip._active.length;
                if (!active) { return; }
                const el =
                    chart.tooltip._active[0].element;
                const x  = el.x;
                const y0 = chart.scales.y.top;
                const y1 = chart.scales.y.bottom;
                const c  = chart.ctx;
                c.save();
                c.beginPath();
                c.setLineDash([5, 4]);
                c.moveTo(x, y0);
                c.lineTo(x, y1);
                c.strokeStyle =
                    "rgba(35,184,174,0.45)";
                c.lineWidth   = 1.5;
                c.stroke();
                /* نقطة تسليط */
                c.beginPath();
                c.arc(x, el.y, 8, 0,
                    Math.PI * 2);
                c.fillStyle =
                    "rgba(35,184,174,0.18)";
                c.fill();
                c.restore();
            }
        };

        const useDataLabels =
            typeof ChartDataLabels !== "undefined";

        /* ── إنشاء الرسم ── */
        predictionChart = new Chart(canvas, {

            type: "line",

            plugins: [crosshairPlugin],

            data: {

                labels: labels,

                datasets: [{

                    label: "الرصيد المتوقع",
                    data:  values,

                    borderColor: "#23b8ae",
                    backgroundColor: grad,
                    borderWidth: 2.8,
                    fill: true,
                    tension: 0.42,

                    pointRadius:     ptRadius,
                    pointHoverRadius: 8,

                    pointBackgroundColor: ptBg,
                    pointBorderColor:     "#ffffff",
                    pointBorderWidth:     2,

                    pointHoverBackgroundColor:
                        "#169f98",
                    pointHoverBorderColor:
                        "#ffffff",
                    pointHoverBorderWidth: 2.5,

                    /* تسميات البيانات */
                    datalabels: useDataLabels
                        ? {
                            display:
                                function (ctx) {
                                    return (
                                        ctx.dataIndex %
                                        labelStep === 0
                                    );
                                },
                            align:   "top",
                            anchor:  "end",
                            color:   "#173c65",
                            backgroundColor:
                                "rgba(240,248,255,0.82)",
                            borderRadius: 5,
                            padding: {
                                top: 3, bottom: 2,
                                left: 5, right: 5
                            },
                            font: {
                                size:   10,
                                weight: "700",
                                family:
                                    "'Bahij TheSansArabic'" +
                                    ", Tahoma, sans-serif"
                            },
                            formatter: function (v) {
                                return Number(v)
                                    .toLocaleString(
                                        "en-US"
                                    );
                            },
                            offset: 4
                        }
                        : { display: false }

                }]

            },

            options: {

                responsive: true,
                maintainAspectRatio: false,

                animation: {
                    duration: 900,
                    easing:   "easeInOutCubic"
                },

                interaction: {
                    mode:      "index",
                    intersect: false
                },

                layout: {
                    padding: {
                        top:    useDataLabels ? 32 : 12,
                        right:  6,
                        bottom: 4,
                        left:   4
                    }
                },

                plugins: {

                    legend: { display: false },

                    tooltip: {
                        backgroundColor:
                            "rgba(10, 25, 50, 0.92)",
                        titleColor:  "#7ec8d8",
                        bodyColor:   "#ffffff",
                        padding:     { x: 14, y: 10 },
                        cornerRadius: 14,
                        borderColor:
                            "rgba(35,184,174,0.35)",
                        borderWidth: 1,
                        displayColors: false,
                        titleFont: {
                            size:   12,
                            weight: "600"
                        },
                        bodyFont: {
                            size:   14,
                            weight: "700"
                        },
                        callbacks: {
                            title: function (items) {
                                return items[0].label;
                            },
                            label: function (item) {
                                const v =
                                    item.parsed.y;
                                const formatted =
                                    Number(v)
                                        .toLocaleString(
                                            "en-US"
                                        );
                                return (
                                    "  " +
                                    formatted +
                                    " ريال"
                                );
                            },
                            afterLabel:
                                function (item) {
                                    /* نسبة النمو من بداية الفترة */
                                    const first =
                                        values[0] || 1;
                                    const pct =
                                        ((item.parsed.y -
                                          first) /
                                         Math.abs(first) *
                                         100
                                        ).toFixed(1);
                                    return (
                                        pct > 0
                                            ? "  ▲ نمو " +
                                              pct + "%"
                                            : ""
                                    );
                                }
                        }
                    },

                    datalabels: useDataLabels
                        ? {}
                        : { display: false }

                },

                scales: {

                    x: {
                        grid:   { display: false },
                        border: { display: false },
                        ticks: {
                            color: "#7a9bb8",
                            font:  { size: 11 },
                            maxTicksLimit: 13,
                            maxRotation: 0
                        }
                    },

                    y: {
                        position: "left",
                        grid: {
                            color: "rgba(122,155,184,0.09)",
                            lineWidth: 1,
                            drawTicks: false
                        },
                        border: {
                            display: false,
                            dash:    [4, 4]
                        },
                        ticks: {
                            color: "#7a9bb8",
                            font:  { size: 11 },
                            maxTicksLimit: 6,
                            padding: 8,
                            callback: function (v) {
                                if (
                                    Math.abs(v) >= 1000000
                                ) {
                                    return (
                                        (v / 1000000)
                                            .toFixed(1) +
                                        "M"
                                    );
                                }
                                if (
                                    Math.abs(v) >= 1000
                                ) {
                                    return (
                                        (v / 1000)
                                            .toFixed(0) +
                                        "K"
                                    );
                                }
                                return v;
                            }
                        },
                        title: {
                            display: true,
                            text:    "ريال",
                            color:   "#7a9bb8",
                            font: {
                                size:   11,
                                weight: "600"
                            },
                            padding: { bottom: 4 }
                        }
                    }

                }

            }

        });

    }


    function showUploadStatus(
        el,
        message,
        isSuccess
    ) {

        if (!el) {
            return;
        }


        el.textContent =
            message;

        el.hidden =
            false;

        el.className =
            "pred-upload-status " +
            (
                isSuccess
                    ? "pred-upload-ok"
                    : "pred-upload-err"
            );

    }


    /* =========================================
       تحديث الرسومات عند تغيير حجم الشاشة
    ========================================= */

    let dashboardResizeTimer =
        null;


    window.addEventListener(
        "resize",
        function () {

            window.clearTimeout(
                dashboardResizeTimer
            );


            dashboardResizeTimer =
                window.setTimeout(
                    function () {

                        if (
                            balanceLineChart
                        ) {

                            balanceLineChart.resize();

                        }


                        if (
                            spendingDonutChart
                        ) {

                            spendingDonutChart.resize();

                        }

                    },
                    180
                );

        }
    );

});