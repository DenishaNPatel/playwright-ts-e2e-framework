import { Locator, Page } from "@playwright/test";
import { BasePage } from "./base.page";
import { Header } from "../components/header.component";

export class AccountPage extends BasePage {
    protected readonly path= '/account';
    readonly header: Header;
    readonly title: Locator;

    constructor(page: Page) {
        super(page);
        this.header= new Header(page);
        this.title= page.getByTestId('page-title');
    }
}