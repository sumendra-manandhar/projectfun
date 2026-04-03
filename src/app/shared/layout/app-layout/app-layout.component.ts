import { Component } from "@angular/core";
import { SidebarService } from "../../services/sidebar.service";
import { CommonModule } from "@angular/common";
import { AppSidebarComponent } from "../app-sidebar/app-sidebar.component";
import { BackdropComponent } from "../backdrop/backdrop.component";
import { RouterModule, Router, NavigationEnd } from "@angular/router";
import { AppHeaderComponent } from "../app-header/app-header.component";

@Component({
  selector: "app-layout",
  imports: [
    CommonModule,
    RouterModule,
    AppHeaderComponent,
    AppSidebarComponent,
    BackdropComponent,
  ],
  templateUrl: "./app-layout.component.html",
})
export class AppLayoutComponent {
  readonly isExpanded$;
  readonly isHovered$;
  readonly isMobileOpen$;
  showSidebar = true;

  constructor(
    public sidebarService: SidebarService,
    private router: Router,
  ) {
    this.isExpanded$ = this.sidebarService.isExpanded$;
    this.isHovered$ = this.sidebarService.isHovered$;
    this.isMobileOpen$ = this.sidebarService.isMobileOpen$;

    this.router.events.subscribe((event) => {
      if (event instanceof NavigationEnd) {
        this.showSidebar = this.shouldShowSidebar(
          event.urlAfterRedirects || this.router.url,
        );
      }
    });

    // Update initial route
    this.showSidebar = this.shouldShowSidebar(this.router.url);
  }

  private shouldShowSidebar(url: string): boolean {
    const hideRoutes = [
      "/userdashboard",
      "/company-registration",
      "/sign-in",
      "/sign-up",
    ];

    if (!url) {
      return true;
    }

    const cleanUrl = url.split("?")[0].split("#")[0];

    return !hideRoutes.some(
      (route) => cleanUrl === route || cleanUrl.startsWith(`${route}/`),
    );
  }

  get containerClasses() {
    return [
      "flex-1",
      "transition-all",
      "duration-300",
      "ease-in-out",
      this.isExpanded$ || this.isHovered$ ? "xl:ml-[290px]" : "xl:ml-[90px]",
      this.isMobileOpen$ ? "ml-0" : "",
    ];
  }
}
