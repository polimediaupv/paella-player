

import { createElementWithHtmlText, DomClass } from './dom';
import Paella from '../Paella';
import ErrorIcon from '../../icons/error.js';
import { getLanguage } from './Localization';


export default class ErrorContainer extends DomClass {
    constructor(player: Paella, message: string = "") {
        super(player, { parent: player.containerElement });

        this.element.className = "error-container";
        
        createElementWithHtmlText(`
            <div>
                <i aria-hidden="true">${ErrorIcon}</i>
                <p role="alert">${message}</p>
            </div>`, this.element);
        this.element.querySelector('p')!.setAttribute('lang', getLanguage());
    }
}
