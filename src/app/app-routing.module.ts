import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './component/home/home.component';
import { AboutComponent } from './component/about/about.component';
import { ContactComponent } from './component/contact/contact.component';
import { ShopComponent } from './component/shop/shop.component';
import { ShopSingleComponent } from './component/shop-single/shop-single.component';
import { ErrorPageComponent } from './component/error-page/error-page.component';
import { ReviewComponent } from './component/review/review.component';
import { LogInComponent } from './component/log-in/log-in.component';
import { SignUpComponent } from './component/sign-up/sign-up.component';
import { UserListComponent } from './component/user-list/user-list.component';
import { UserAddEditComponent } from './component/user-add-edit/user-add-edit.component';

const routes: Routes = [
  {path:"",redirectTo:'/home',pathMatch:'full'},
  {path:"home",component:HomeComponent},
  {path:"about",component:AboutComponent},
  {path:"contact",component:ContactComponent},
  {path:"shop",component:ShopComponent},
  {path:"single",component:ShopSingleComponent},
  {path:"login",component:LogInComponent},
  {path:"signup",component:SignUpComponent},
  {path:"users",component:UserListComponent},
  {path:"users/add",component:UserAddEditComponent},
  {path:"users/edit/:id",component:UserAddEditComponent},
  {path:"**",component:ErrorPageComponent},

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
