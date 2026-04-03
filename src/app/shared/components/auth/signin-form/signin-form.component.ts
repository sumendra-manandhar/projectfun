import { CommonModule } from "@angular/common";
import { Component } from "@angular/core";
import { Router } from "@angular/router";
import { AuthService } from "../../../services/auth.service";
import { LabelComponent } from "../../form/label/label.component";
import { CheckboxComponent } from "../../form/input/checkbox.component";
import { ButtonComponent } from "../../ui/button/button.component";
import { InputFieldComponent } from "../../form/input/input-field.component";
import { RouterModule } from "@angular/router";
import { FormsModule } from "@angular/forms";
import { ModalComponent } from "../../ui/modal/modal.component";
import { ModalService } from "../../../services/modal.service";

@Component({
  selector: "app-signin-form",
  imports: [
    LabelComponent,
    CheckboxComponent,
    ButtonComponent,
    InputFieldComponent,
    RouterModule,
    FormsModule,
    CommonModule,
    ModalComponent,
  ],
  templateUrl: "./signin-form.component.html",
  styles: ``,
})
export class SigninFormComponent {
  showPassword = false;
  isChecked = false;

  loginMethod: "email" | "phone" = "email";
  email = "";
  phone = "";
  password = "";
  errorMessage = "";

  private readonly validCredentials = {
    email: "admin@example.com",
    phone: "+1234567890",
    password: "Admin@123",
  };

  // forgot password state
  forgotMethod: "email" | "phone" = "email";
  forgotEmail = "";
  forgotPhone = "";
  forgotStep = 1;
  isCodeSent = false;
  timerSeconds = 0;
  otpCode = "";
  masterOtp = "123456";
  newPassword = "";
  confirmPassword = "";
  private countdownTimer?: number;

  isOpen = false;
  openModal() {
    this.isOpen = true;
    this.errorMessage = "";
  }
  closeModal() {
    this.isOpen = false;
    this.resetForgotState();
    this.errorMessage = "";
  }

  address = {
    country: "United States.",
    cityState: "Phoenix, Arizona, United States.",
    postalCode: "ERT 2489",
    taxId: "AS4568384",
  };

  handleSave() {
    // Handle save logic here
    console.log("Saving changes...");
    this.modal.closeModal();
  }

  sendActivationCode() {
    if (this.forgotMethod === "email" && !this.forgotEmail.trim()) {
      this.errorMessage = "Please enter your email.";
      return;
    }
    if (this.forgotMethod === "phone" && !this.forgotPhone.trim()) {
      this.errorMessage = "Please enter your phone number.";
      return;
    }

    this.errorMessage = "";
    this.isCodeSent = true;
    this.forgotStep = 2;

    // Simulate sending activation code
    console.log(
      `Activation code sent to ${
        this.forgotMethod === "email" ? this.forgotEmail : this.forgotPhone
      }`,
    );

    this.startTimer(120);
  }

  retrySendActivationCode() {
    this.sendActivationCode();
  }

  verifyOtp() {
    const code = this.otpCode.trim();
    if (code.length !== 6) {
      this.errorMessage = "Please enter the 6-digit code.";
      return;
    }
    if (code !== this.masterOtp) {
      this.errorMessage = "Invalid code. Please check and try again.";
      return;
    }

    this.errorMessage = "";
    this.forgotStep = 3;
  }

  get resetPasswordRequirements() {
    return {
      length: this.newPassword.length >= 8,
      uppercase: /[A-Z]/.test(this.newPassword),
      lowercase: /[a-z]/.test(this.newPassword),
      number: /\d/.test(this.newPassword),
      special: /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(this.newPassword),
    };
  }

  get isResetPasswordValid() {
    const req = this.resetPasswordRequirements;
    return (
      req.length && req.uppercase && req.lowercase && req.number && req.special
    );
  }

  get resetPasswordsMatch() {
    return (
      this.newPassword === this.confirmPassword &&
      this.confirmPassword.length > 0
    );
  }

  resetPassword() {
    if (!this.newPassword.trim() || !this.confirmPassword.trim()) {
      this.errorMessage = "Please enter and confirm the new password.";
      return;
    }
    if (!this.isResetPasswordValid) {
      this.errorMessage =
        "Password must be at least 8 chars and include upper, lower, number, special.";
      return;
    }
    if (!this.resetPasswordsMatch) {
      this.errorMessage = "Passwords do not match.";
      return;
    }

    // simulate successful password update
    this.errorMessage = "";
    alert(
      "Password successfully changed. Please sign in with your new password.",
    );
    this.closeModal();
    this.router.navigate(["/signin"]);
  }

  startTimer(seconds: number) {
    this.timerSeconds = seconds;
    if (this.countdownTimer) {
      window.clearInterval(this.countdownTimer);
    }
    this.countdownTimer = window.setInterval(() => {
      if (this.timerSeconds > 0) {
        this.timerSeconds -= 1;
      } else {
        if (this.countdownTimer) {
          window.clearInterval(this.countdownTimer);
        }
      }
    }, 1000);
  }

  resetForgotState() {
    this.forgotMethod = "email";
    this.forgotEmail = "";
    this.forgotPhone = "";
    this.forgotStep = 1;
    this.isCodeSent = false;
    this.timerSeconds = 0;
    this.otpCode = "";
    this.newPassword = "";
    this.confirmPassword = "";
    this.errorMessage = "";
    if (this.countdownTimer) {
      window.clearInterval(this.countdownTimer);
    }
  }

  constructor(
    public modal: ModalService,
    private router: Router,
    private authService: AuthService,
  ) {}

  togglePasswordVisibility() {
    this.showPassword = !this.showPassword;
  }

  onSignIn() {
    this.errorMessage = "";

    if (this.loginMethod === "email") {
      if (
        this.email.trim() === this.validCredentials.email &&
        this.password === this.validCredentials.password
      ) {
        this.authService.login();
        this.router.navigate(["/userdashboard"]);
        return;
      }
      this.errorMessage = "Invalid email or password. Please try again.";
      console.log("Failed email login attempt:", this.email);
      return;
    }

    if (this.loginMethod === "phone") {
      if (
        this.phone.trim() === this.validCredentials.phone &&
        this.password === this.validCredentials.password
      ) {
        this.authService.login();
        this.router.navigate(["/userdashboard"]);
        return;
      }
      this.errorMessage = "Invalid phone number or password. Please try again.";
      console.log("Failed phone login attempt:", this.phone);
    }
  }
}
