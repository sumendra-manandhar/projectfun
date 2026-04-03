import { Routes } from "@angular/router";
import { EcommerceComponent } from "./pages/dashboard/ecommerce/ecommerce.component";
import { ProfileComponent } from "./pages/profile/profile.component";
import { FormElementsComponent } from "./pages/forms/form-elements/form-elements.component";
import { BasicTablesComponent } from "./pages/tables/basic-tables/basic-tables.component";
import { BlankComponent } from "./pages/blank/blank.component";
import { NotFoundComponent } from "./pages/other-page/not-found/not-found.component";
import { AppLayoutComponent } from "./shared/layout/app-layout/app-layout.component";
import { InvoicesComponent } from "./pages/invoices/invoices.component";
import { LineChartComponent } from "./pages/charts/line-chart/line-chart.component";
import { BarChartComponent } from "./pages/charts/bar-chart/bar-chart.component";
import { AlertsComponent } from "./pages/ui-elements/alerts/alerts.component";
import { AvatarElementComponent } from "./pages/ui-elements/avatar-element/avatar-element.component";
import { BadgesComponent } from "./pages/ui-elements/badges/badges.component";
import { ButtonsComponent } from "./pages/ui-elements/buttons/buttons.component";
import { ImagesComponent } from "./pages/ui-elements/images/images.component";
import { VideosComponent } from "./pages/ui-elements/videos/videos.component";
import { SignInComponent } from "./pages/auth-pages/sign-in/sign-in.component";
import { SignUpComponent } from "./pages/auth-pages/sign-up/sign-up.component";
import { UserDashboardComponent } from "./pages/dashboard/user-dashboard/user-dashboard.component";
import { CompanyRegistrationComponent } from "./pages/dashboard/company-registration/company-registration.component";
import { CalenderComponent } from "./pages/calender/calender.component";
import { AuthGuard } from "./shared/guards/auth.guard";

export const routes: Routes = [
  {
    path: "dashboard",
    redirectTo: "",
    pathMatch: "full",
  },
  {
    path: "",
    component: AppLayoutComponent,
    canActivate: [AuthGuard],
    canActivateChild: [AuthGuard],
    children: [
      {
        path: "",
        component: EcommerceComponent,
        pathMatch: "full",
        title: "Angular Ecommerce Dashboard | Project Fun - Allrounder",
      },
      {
        path: "calendar",
        component: CalenderComponent,
        title: "Angular Calender | Project Fun - Allrounder",
      },
      {
        path: "profile",
        component: ProfileComponent,
        title: "Angular Profile Dashboard | Project Fun - Allrounder",
      },
      {
        path: "form-elements",
        component: FormElementsComponent,
        title: "Angular Form Elements Dashboard | Project Fun - Allrounder",
      },
      {
        path: "basic-tables",
        component: BasicTablesComponent,
        title: "Angular Basic Tables Dashboard | Project Fun - Allrounder",
      },
      {
        path: "blank",
        component: BlankComponent,
        title: "Angular Blank Dashboard | Project Fun - Allrounder",
      },
      {
        path: "userdashboard",
        children: [
          { path: "", component: UserDashboardComponent },
          { path: ":orgId", component: UserDashboardComponent },
        ],
        title: "User Dashboard | Project Fun - Allrounder",
      },
      {
        path: "org/:orgId",
        component: EcommerceComponent,
        title: "Angular Ecommerce Dashboard | Project Fun - Allrounder",
      },
      {
        path: "company-registration",
        component: CompanyRegistrationComponent,
        title: "Company Registration | Project Fun - Allrounder",
      },
      // support tickets
      {
        path: "invoice",
        component: InvoicesComponent,
        title: "Angular Invoice Details Dashboard | Project Fun - Allrounder",
      },
      {
        path: "line-chart",
        component: LineChartComponent,
        title: "Angular Line Chart Dashboard | Project Fun - Allrounder",
      },
      {
        path: "bar-chart",
        component: BarChartComponent,
        title: "Angular Bar Chart Dashboard | Project Fun - Allrounder",
      },
      {
        path: "alerts",
        component: AlertsComponent,
        title: "Angular Alerts Dashboard | Project Fun - Allrounder",
      },
      {
        path: "avatars",
        component: AvatarElementComponent,
        title: "Angular Avatars Dashboard | Project Fun - Allrounder",
      },
      {
        path: "badge",
        component: BadgesComponent,
        title: "Angular Badges Dashboard | Project Fun - Allrounder",
      },
      {
        path: "buttons",
        component: ButtonsComponent,
        title: "Angular Buttons Dashboard | Project Fun - Allrounder",
      },
      {
        path: "images",
        component: ImagesComponent,
        title: "Angular Images Dashboard | Project Fun - Allrounder",
      },
      {
        path: "videos",
        component: VideosComponent,
        title: "Angular Videos Dashboard | Project Fun - Allrounder",
      },
    ],
  },
  // auth pages
  {
    path: "signin",
    component: SignInComponent,
    title: "Angular Sign In Dashboard | Project Fun - Allrounder",
  },
  {
    path: "signup",
    component: SignUpComponent,
    title: "Angular Sign Up Dashboard | Project Fun - Allrounder",
  },
  {
    path: "userdashboard",
    component: UserDashboardComponent,
    canActivate: [AuthGuard],
    title: "Select Organization | Project Fun - Allrounder",
  },
  // error pages
  {
    path: "**",
    component: NotFoundComponent,
    title: "Angular NotFound Dashboard | Project Fun - Allrounder",
  },
];
