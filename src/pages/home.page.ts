import { Locator, Page } from "@playwright/test";
import { BasePage } from "./base.page";
import { Header } from "../components/header.component";

export class HomePage extends BasePage {
    protected readonly path= '/';
    readonly header: Header;
    readonly productNames: Locator;
    readonly searchInput: Locator;
    readonly searchButton: Locator;

    constructor(page: Page) {
        super(page);
        this.header= new Header(page);
        this.productNames= page.getByTestId('product-name');
        this.searchInput= page.getByTestId('search-query');
        this.searchButton= page.getByTestId('search-submit');
    }

    async search(term: string): Promise<void> {
        await this.searchInput.fill(term);
        await this.searchButton.click();
    }

    async openFirstProduct(): Promise<void> {
        await this.productNames.first().click();
    }
}