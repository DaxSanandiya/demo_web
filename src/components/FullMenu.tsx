import { fullMenu } from '../data/content'

export function FullMenu() {
  return (
    <section
      id="full-menu"
      className="full-menu surface-light section-pad"
      aria-labelledby="full-menu-title"
    >
      <div className="container-shell full-menu__inner">
        <div className="full-menu__intro">
          <p className="eyebrow">The complete list</p>
          <h2 id="full-menu-title" className="section-title section-title--small">
            SIMPLE,{' '}
            <br />
            ON PURPOSE.
          </h2>
          <p>
            Four drinks in each column. Nothing hidden behind a long
            description — just enough detail to choose without hesitation.
          </p>
          <span className="demo-badge">All prices are fictional demo data</span>
        </div>

        <div className="full-menu__columns">
          {fullMenu.map((group) => (
            <div key={group.title} className="full-menu__group">
              <div className="full-menu__group-head">
                <h3>{group.title}</h3>
                <span>{group.note}</span>
              </div>
              <ul>
                {group.items.map((item) => (
                  <li key={item.name}>
                    <div className="full-menu__item-text">
                      <span className="full-menu__item-name">{item.name}</span>
                      <span className="full-menu__item-detail">{item.detail}</span>
                    </div>
                    <span className="full-menu__item-price">{item.price}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
