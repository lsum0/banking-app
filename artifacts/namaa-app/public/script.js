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
       عناصر OTP
    ========================================= */

    const otpForm =
        getElement("otpForm");

    const otpMessage =
        getElement("otpMessage");

    const otpInputs =
        Array.from(
            document.querySelectorAll(".otp-input")
        );


    /* =========================================
       عناصر إنشاء الحساب
    ========================================= */

    const signupForm =
        getElement("signupForm");

    const identityInput =
        getElement("identityInput");

    const phoneInput =
        getElement("phoneInput");

    const phoneBox =
        getElement("phoneBox");

    const termsCheckbox =
        getElement("termsCheckbox");

    const signupButton =
        getElement("signupButton");

    const identityError =
        getElement("identityError");

    const phoneError =
        getElement("phoneError");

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
            otpInputs[0]
        );

    }, 4200);


    /* =========================================
       OTP
    ========================================= */

    function getOtpCode() {

        return otpInputs
            .map(function (input) {

                return input.value;

            })
            .join("");

    }


    function completeOtp() {

        if (otpCompleted) {
            return;
        }


        const code =
            getOtpCode();


        if (code.length !== 4) {

            otpMessage.textContent =
                translations[
                    currentLanguage
                ].otpIncomplete;


            otpMessage.className =
                "status-message error";


            return;

        }


        otpCompleted =
            true;


        otpMessage.textContent =
            translations[
                currentLanguage
            ].otpSuccess;


        otpMessage.className =
            "status-message success";


        otpInputs.forEach(function (input) {

            input.disabled =
                true;

        });


        window.setTimeout(function () {

            openScreen(
                otpScreen,
                signupScreen,
                identityInput
            );

        }, 700);

    }


    otpInputs.forEach(function (
        input,
        index
    ) {

        input.addEventListener(
            "input",
            function () {

                otpMessage.textContent =
                    "";


                otpMessage.className =
                    "status-message";


                input.value =
                    normalizeNumber(
                        input.value
                    ).slice(-1);


                if (
                    input.value &&
                    index < otpInputs.length - 1
                ) {

                    otpInputs[
                        index + 1
                    ].focus();

                }


                if (
                    getOtpCode().length === 4
                ) {

                    window.setTimeout(
                        completeOtp,
                        180
                    );

                }

            }
        );


        input.addEventListener(
            "keydown",
            function (event) {

                if (
                    event.key === "Backspace" &&
                    !input.value &&
                    index > 0
                ) {

                    otpInputs[
                        index - 1
                    ].value = "";


                    otpInputs[
                        index - 1
                    ].focus();

                }

            }
        );


        input.addEventListener(
            "paste",
            function (event) {

                const pasted =
                    normalizeNumber(
                        event.clipboardData
                            .getData("text")
                    ).slice(0, 4);


                if (!pasted) {
                    return;
                }


                event.preventDefault();


                pasted
                    .split("")
                    .forEach(function (
                        digit,
                        digitIndex
                    ) {

                        if (
                            otpInputs[digitIndex]
                        ) {

                            otpInputs[
                                digitIndex
                            ].value = digit;

                        }

                    });


                if (pasted.length === 4) {

                    completeOtp();

                } else {

                    otpInputs[
                        pasted.length
                    ].focus();

                }

            }
        );

    });


    otpForm.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();

            completeOtp();

        }
    );


    /* =========================================
       إنشاء الحساب
    ========================================= */

    phoneInput.addEventListener(
        "input",
        function () {

            phoneInput.value =
                normalizeNumber(
                    phoneInput.value
                ).slice(0, 9);

        }
    );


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


    signupForm.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();


            identityError.textContent =
                "";

            phoneError.textContent =
                "";

            termsError.textContent =
                "";


            identityInput.classList.remove(
                "invalid"
            );

            phoneBox.classList.remove(
                "invalid"
            );


            const identity =
                identityInput.value.trim();


            const phone =
                normalizeNumber(
                    phoneInput.value
                );


            let valid =
                true;


            if (identity.length < 4) {

                identityInput.classList.add(
                    "invalid"
                );


                identityError.textContent =
                    translations[
                        currentLanguage
                    ].identityError;


                valid =
                    false;

            }


            if (
                phone.length !== 9 ||
                !phone.startsWith("5")
            ) {

                phoneBox.classList.add(
                    "invalid"
                );


                phoneError.textContent =
                    translations[
                        currentLanguage
                    ].phoneError;


                valid =
                    false;

            }


            if (!termsCheckbox.checked) {

                termsError.textContent =
                    translations[
                        currentLanguage
                    ].termsError;


                valid =
                    false;

            }


            if (!valid) {
                return;
            }


            signupButton.classList.add(
                "loading"
            );


            signupButton.disabled =
                true;


            window.setTimeout(function () {

                signupButton.classList.remove(
                    "loading"
                );


                signupButton.disabled =
                    false;


                loginIdentity.value =
                    identity;


                openScreen(
                    signupScreen,
                    loginScreen,
                    loginPassword
                );

            }, 1000);

        }
    );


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
                identityInput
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
                                    نعيد ضبط حجم الرسومات بعد
                                    ظهور الشاشة لضمان العرض الصحيح.
                                */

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


        /* رفع Excel — نماء */

        const excelInput =
            document.getElementById(
                "predExcelInput"
            );

        const uploadLabel =
            document.getElementById(
                "predUploadLabel"
            );

        const uploadText =
            document.getElementById(
                "predUploadText"
            );

        const uploadStatus =
            document.getElementById(
                "predUploadStatus"
            );


        if (excelInput) {

            excelInput.addEventListener(
                "change",
                function () {

                    const file =
                        excelInput.files[0];

                    if (!file) {
                        return;
                    }

                    if (uploadText) {
                        uploadText.textContent =
                            file.name;
                    }

                    if (uploadLabel) {
                        uploadLabel.classList.add(
                            "pred-upload-loaded"
                        );
                    }

                    if (
                        typeof XLSX ===
                        "undefined"
                    ) {
                        showUploadStatus(
                            uploadStatus,
                            "⚠️ مكتبة Excel غير محملة.",
                            false
                        );
                        return;
                    }

                    showUploadStatus(
                        uploadStatus,
                        "⏳ جاري تحليل الملف...",
                        true
                    );

                    const reader =
                        new FileReader();

                    reader.onload =
                        function (event) {

                            try {

                                const data =
                                    new Uint8Array(
                                        event.target.result
                                    );

                                const workbook =
                                    XLSX.read(
                                        data,
                                        {
                                            type: "array",
                                            cellDates: false
                                        }
                                    );

                                const parsed =
                                    parseNamaaExcel(
                                        workbook
                                    );

                                if (parsed) {

                                    showUploadStatus(
                                        uploadStatus,
                                        "✅ " +
                                            parsed.clients.length +
                                            " عميل | " +
                                            parsed.transactions.length.toLocaleString("en-US") +
                                            " معاملة — اختر عميلاً",
                                        true
                                    );

                                    showClientSelector(
                                        parsed.clients,
                                        parsed.transactions
                                    );

                                } else {

                                    const sheet =
                                        workbook.Sheets[
                                            workbook.SheetNames[0]
                                        ];

                                    const rows =
                                        XLSX.utils.sheet_to_json(
                                            sheet,
                                            { header: 1 }
                                        );

                                    showUploadStatus(
                                        uploadStatus,
                                        "✅ تم قراءة " +
                                            rows.length +
                                            " سجل.",
                                        true
                                    );

                                }

                            } catch (err) {

                                console.error(err);

                                showUploadStatus(
                                    uploadStatus,
                                    "❌ تعذر قراءة الملف.",
                                    false
                                );

                            }

                        };

                    reader.readAsArrayBuffer(file);

                }
            );

        }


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
                savingRate + "%";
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
                ) + " SAR";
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
                Math.round(goalPct) + "%";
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


        /* تسجيل plugin datalabels إن وجد */

        if (
            typeof ChartDataLabels !==
            "undefined" &&
            !Chart.registry.plugins.get(
                "datalabels"
            )
        ) {

            Chart.register(
                ChartDataLabels
            );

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


        const allMonths = [
            "يناير", "فبراير", "مارس",
            "أبريل", "مايو", "يونيو",
            "يوليو", "أغسطس", "سبتمبر",
            "أكتوبر", "نوفمبر", "ديسمبر"
        ];


        const labels = [];
        const values = [];
        const pointStyles = [];   /* لتمييز الفعلي عن المتوقع */
        const pointColors = [];

        if (
            predMonthlyActual &&
            predMonthlyActual.length === 12
        ) {

            /*
             * نستخدم الأرصدة الشهرية الفعلية من Excel،
             * ثم نكمل بالتسقيط للأمام إن طُلب أكثر من 12 شهرًا
             */

            for (let i = 0; i < 12; i++) {
                labels.push(allMonths[i]);
                values.push(predMonthlyActual[i]);
                pointColors.push("#23b8ae");
                pointStyles.push("circle");
            }

            /* تسقيط ما بعد 12 شهر */
            if (months > 12) {
                let runningVal =
                    predMonthlyActual[11];

                for (
                    let i = 12;
                    i < months;
                    i++
                ) {
                    labels.push(allMonths[i % 12]);
                    runningVal =
                        runningVal *
                        (1 + monthlyRate) +
                        monthlySaving;
                    values.push(Math.round(runningVal));
                    pointColors.push("#93c5fd");  /* لون مختلف للمتوقع */
                    pointStyles.push("rectRot");
                }
            }

        } else {

            /* التسقيط المعتاد بدون بيانات Excel */

            let accumulated = 0;

            for (
                let i = 0;
                i < months;
                i++
            ) {
                labels.push(allMonths[i % 12]);
                accumulated =
                    accumulated *
                    (1 + monthlyRate) +
                    monthlySaving;
                values.push(Math.round(accumulated));
                pointColors.push("#23b8ae");
                pointStyles.push("circle");
            }

        }


        if (predictionChart) {
            predictionChart.destroy();
            predictionChart = null;
        }


        const ctx =
            canvas.getContext("2d");

        const gradient =
            ctx.createLinearGradient(
                0, 0, 0, 200
            );

        gradient.addColorStop(
            0,
            "rgba(35, 184, 174, 0.30)"
        );

        gradient.addColorStop(
            1,
            "rgba(35, 184, 174, 0)"
        );


        const useDataLabels =
            typeof ChartDataLabels !==
            "undefined";


        predictionChart =
            new Chart(canvas, {

                type: "line",

                data: {

                    labels: labels,

                    datasets: [
                        {

                            label:
                                "الرصيد المتوقع",

                            data:
                                values,

                            borderColor:
                                "#23b8ae",

                            backgroundColor:
                                gradient,

                            borderWidth:
                                2.6,

                            fill:
                                true,

                            tension:
                                0.40,

                            pointRadius:
                                5,

                            pointBackgroundColor:
                                pointColors,

                            pointBorderColor:
                                "#ffffff",

                            pointBorderWidth:
                                2,

                            pointStyle:
                                pointStyles,

                            pointHoverRadius:
                                7,

                            pointHoverBackgroundColor:
                                pointColors,

                            pointHoverBorderColor:
                                "#ffffff",

                            pointHoverBorderWidth:
                                2.5,

                            datalabels: useDataLabels
                                ? {
                                    display: true,
                                    align: "top",
                                    anchor: "end",
                                    color: "#4b7a9e",
                                    font: {
                                        size: 10,
                                        weight: "700",
                                        family:
                                            "'Bahij TheSansArabic'" +
                                            ", Tahoma, sans-serif"
                                    },
                                    formatter:
                                        function (v) {
                                            if (v >= 1000) {
                                                return (
                                                    (
                                                        v / 1000
                                                    ).toFixed(1) + "K"
                                                );
                                            }
                                            return v;
                                        },
                                    offset: 2,
                                    padding: 0
                                }
                                : { display: false }

                        }
                    ]

                },

                options: {

                    responsive:
                        true,

                    maintainAspectRatio:
                        false,

                    interaction: {
                        mode: "index",
                        intersect: false
                    },

                    layout: {
                        padding: {
                            top:
                                useDataLabels
                                    ? 28
                                    : 10,
                            right: 8,
                            bottom: 4,
                            left: 4
                        }
                    },

                    plugins: {

                        legend: {
                            display: false
                        },

                        tooltip: {

                            backgroundColor:
                                "rgba(4, 20, 42, 0.90)",

                            titleColor:
                                "#c8d9ec",

                            bodyColor:
                                "#ffffff",

                            padding:
                                12,

                            cornerRadius:
                                12,

                            callbacks: {

                                label:
                                    function (ctx) {
                                        return (
                                            "  " +
                                            dashboardFormatNumber(
                                                ctx.parsed.y
                                            ) +
                                            " ريال"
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

                            grid: {
                                display: false
                            },

                            border: {
                                display: false
                            },

                            ticks: {

                                color:
                                    "#7a9bb8",

                                font: {
                                    size: 11
                                },

                                maxTicksLimit:
                                    12

                            }

                        },

                        y: {

                            grid: {
                                color:
                                    "rgba(122,155,184,0.10)"
                            },

                            border: {
                                display: false
                            },

                            ticks: {

                                color:
                                    "#7a9bb8",

                                font: {
                                    size: 11
                                },

                                callback:
                                    function (v) {
                                        if (v >= 1000) {
                                            return (
                                                (v / 1000).toFixed(0) +
                                                "K"
                                            );
                                        }
                                        return v;
                                    }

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