import { CommonModule } from "@angular/common";
import { Component } from "@angular/core";
import { LabelComponent } from "../../form/label/label.component";
import { CheckboxComponent } from "../../form/input/checkbox.component";
import { InputFieldComponent } from "../../form/input/input-field.component";
import { ButtonComponent } from "../../ui/button/button.component";
import { RouterModule } from "@angular/router";
import { FormsModule } from "@angular/forms";
import { PhoneInputComponent } from "../../form/group-input/phone-input/phone-input.component";

@Component({
  selector: "app-signup-form",
  imports: [
    CommonModule,
    LabelComponent,
    CheckboxComponent,
    InputFieldComponent,
    ButtonComponent,
    RouterModule,
    FormsModule,
    PhoneInputComponent,
  ],
  templateUrl: "./signup-form.component.html",
  styles: ``,
})
export class SignupFormComponent {
  showPassword = false;
  showConfirmPassword = false;
  isChecked = false;

  fname = "";
  mname = "";
  lname = "";
  username = "";
  email = "";
  password = "";
  confirmPassword = "";
  country = "";
  phoneCode = "";
  mobile = "";

  private readonly phoneCodesByCountry: Record<string, string> = {
    US: "+1",
    CA: "+1",
    UK: "+44",
    AU: "+61",
    IN: "+91",
    DE: "+49",
    FR: "+33",
    JP: "+81",
    CN: "+86",
    BR: "+55",
  };

  onCountryChange(countryCode: string) {
    this.country = countryCode;
    this.phoneCode = this.phoneCodesByCountry[countryCode] ?? "";
  }

  countries = [
    { code: "Nepal", label: "+977" },
    { code: "India", label: "+91" },
    { code: "USA", label: "+1" },
    { code: "Australia", label: "+61" },
  ];

  handlePhoneNumberChange(phoneNumber: string) {
    console.log("Updated phone number:", phoneNumber);
  }

  // Password validation requirements
  get passwordRequirements() {
    return {
      length: this.password.length >= 8,
      uppercase: /[A-Z]/.test(this.password),
      lowercase: /[a-z]/.test(this.password),
      special: /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(this.password),
      number: /\d/.test(this.password),
    };
  }

  get isPasswordValid() {
    const reqs = this.passwordRequirements;
    return (
      reqs.length &&
      reqs.uppercase &&
      reqs.lowercase &&
      reqs.special &&
      reqs.number
    );
  }

  get passwordsMatch() {
    return (
      this.password === this.confirmPassword && this.confirmPassword.length > 0
    );
  }

  togglePasswordVisibility() {
    this.showPassword = !this.showPassword;
  }

  toggleConfirmPasswordVisibility() {
    this.showConfirmPassword = !this.showConfirmPassword;
  }

  onSignUp() {
    console.log("First Name:", this.fname);
    console.log("Middle Name:", this.mname);
    console.log("Last Name:", this.lname);
    console.log("Username:", this.username);
    console.log("Email:", this.email);
    console.log("Password:", this.password);
    console.log("Confirm Password:", this.confirmPassword);
    console.log("Country:", this.country);
    console.log("Phone Code:", this.phoneCode);
    console.log("Mobile:", this.mobile);
    console.log("Terms Accepted:", this.isChecked);
  }
}
