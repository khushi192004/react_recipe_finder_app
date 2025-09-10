import React from "react";

function Footer() {
  return (
    <div>
      <footer className="uk-section uk-section-default">
        <div className="uk-container uk-text-secondary uk-text-500 uk-background-blend-darken">
          <div className="uk-child-width-1-2@s" data-uk-grid>
            
            <div className="uk-flex uk-flex-middle uk-flex-right@s">
              <div data-uk-grid className="uk-child-width-auto uk-grid-small">
                <div>
                  <a
                    href="https://www.facebook.com/"
                    data-uk-icon="icon: facebook; ratio: 0.8"
                    className="uk-icon-button facebook"
                    target="_blank"
                  />
                </div>
                <div>
                  <a
                    href="https://www.instagram.com/"
                    data-uk-icon="icon: instagram; ratio: 0.8"
                    className="uk-icon-button instagram"
                    target="_blank"
                  />
                </div>
                <div>
                  <a
                    href="mailto:info@blacompany.com"
                    data-uk-icon="icon: twitter; ratio: 0.8"
                    className="uk-icon-button twitter"
                    target="_blank"
                  />
                </div>
              </div>
            </div>
          </div>
          <div
            className="uk-child-width-1-2@s uk-child-width-1-4@m"
            data-uk-grid
          >
  
          </div>          
        </div>
      </footer>

     
    </div>
  );
}

export default Footer;
