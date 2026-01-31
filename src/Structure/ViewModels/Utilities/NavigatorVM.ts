import { NavigationHandler } from "../../../MyLib/Structure/ViewModels/NavigationHandler"



export class NavigatorVM extends NavigationHandler{

    public HomePage = ()=>this.navigateTo('/home') 
    public AboutPage = ()=>this.navigateTo('/about') 
    public BlogPage = ()=>this.navigateTo('/blog')
    public ContactPage = ()=>this.navigateTo('/contact') 
    public ResumePage = ()=>this.navigateTo('/resume') 
    public Certificats = ()=>this.navigateTo('/certificats') 
    public TeamPage = ()=>this.navigateTo('/team') 
    public Services = ()=>this.navigateTo('/services') 
    public Artical = (id:string)=> this.navigateTo('/artical/'+id) 
    public FQA = ()=> this.navigateTo('/FQA')
    public Service = (id:string)=> this.navigateTo('/service/'+id)  
    public BeforeAndAfterCategories = ()=>this.navigateTo('/gallery')
    public BeforeAndAfterCategory = (id?:string)=> this.navigateTo(id?('/create-before-and-after-category/'+id):('/create-before-and-after-category')) 
}