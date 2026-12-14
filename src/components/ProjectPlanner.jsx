import JourneyVisual from './JourneyVisual';
import { scopes, sizeFee } from './projectScopes';
import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Globe, ShoppingBag, PanelsTopLeft, Smartphone, Workflow, Check, Clock3, FileText, PencilRuler, Code2, Rocket, Search } from 'lucide-react';
import './ProjectPlanner.css';

// Planning ranges in thousands of INR, with a baseline delivery window in weeks.
const builds = {
  website: { name: 'Website', type: 'Business Website Development', icon: Globe, cost: [25, 40], weeks: [2, 3], unit: 'pages', count: 5 },
  store: { name: 'E-commerce', type: 'E-commerce Storefront', icon: ShoppingBag, cost: [45, 75], weeks: [3, 5], unit: 'pages', count: 5 },
  software: { name: 'Custom software', type: 'Custom Web Application', icon: PanelsTopLeft, cost: [100, 160], weeks: [4, 8], unit: 'screens', count: 5 },
  app: { name: 'Mobile app', type: 'Mobile App Development', icon: Smartphone, cost: [120, 200], weeks: [6, 10], unit: 'screens', count: 5 },
  ai: { name: 'AI automation', type: 'AI & Workflow Automation', icon: Workflow, cost: [35, 65], weeks: [2, 4], unit: 'workflows', count: 1 },
};
/* Legacy shared extras
const extras = [
  { name: 'Admin dashboard', cost: 15 },
  { name: 'User accounts', cost: 10 },
  { name: 'Online payments', cost: 12 },
  { name: 'AI assistant', cost: 25 },
];
*/
const goals = [
  { goal: 'I need more enquiries', build: 'website', title: 'Lead generation website', text: 'Show visitors what you offer, answer their questions and let them request a quote or call you from any page.', example: 'Mahaveerya Herbal', slug: 'mahaveer-herbals', image: 'mahaveer-herbals-storefront' },
  { goal: 'I want to sell online', build: 'store', title: 'Online store', text: 'Give customers a searchable catalogue, a simple checkout and a way to track their orders.', example: 'Buy Elaichi Online', slug: 'buy-elaichi-online', image: 'buy-elaichi-storefront' },
  { goal: 'My team relies on spreadsheets', build: 'software', title: 'Custom operations dashboard', text: 'Bring approvals, records and reports into one workspace. Give each team member access to the tasks they own.', example: 'Nova CMS', slug: 'nova-cms', image: 'nova-cms-workspace' },
  { goal: 'I want to automate routine work', build: 'ai', title: 'Workflow automation', text: 'Start with one repeated task, such as extracting invoice details, checking for missing fields and sending exceptions to a reviewer.', link: '/services/ai-development', example: 'AI development' },
  { goal: 'I want to test a startup idea', build: 'app', title: 'Mobile app MVP', text: 'Test a single customer journey with a small group of users before investing in a full app. Track where people finish or drop out.', link: '/services/mvp-development', example: 'MVP development' },
];
const stages = [
  { name: 'Discovery', icon: Search },
  { name: 'Planning', icon: FileText },
  { name: 'Design', icon: PencilRuler },
  { name: 'Development & QA', icon: Code2 },
  { name: 'Launch', icon: Rocket },
];

/* Previous static examples
const stages = [
  { name: 'Discovery', icon: Search, title: 'Define the first release', text: 'We map the customer journey with you and agree on what a successful order looks like.', file: 'Project brief', rows: ['Customer goal / Buy without creating an account', 'First release / Catalogue, cart and checkout', 'Later release / Loyalty rewards'] },
  { name: 'Planning', icon: FileText, title: 'Agree on scope and milestones', text: 'You review the scope, price and acceptance criteria for each milestone before work starts.', file: 'Milestone plan', rows: ['Week 1 / Product catalogue and navigation', 'Week 2 / Cart and payment integration', 'Week 3 / Order tracking and launch checks'] },
  { name: 'Design', icon: PencilRuler, title: 'Try the shopping flow', text: 'Walk through the prototype on desktop and mobile. We refine the product page and checkout based on your feedback.', file: 'Storefront prototype', image: 'buy-elaichi-storefront' },
  { name: 'Development & QA', icon: Code2, title: 'Check the working store', text: 'You get a staging link to try the store. We test checkout, payments and recovery from failed orders.', file: 'Checkout test cases', rows: ['Successful payment / Create one order', 'Failed payment / Keep the cart available', 'Out of stock / Prevent checkout'] },
  { name: 'Launch', icon: Rocket, title: 'Take ownership of the store', text: 'We publish the store, verify a live order together and show your team how to manage it.', file: 'Handover checklist', rows: ['Access / Domain, hosting and source code', 'Training / Update stock and issue refunds', 'Monitoring / Order alerts and backups'] },
];
*/
const money = value => '₹' + Math.round(value * 1000).toLocaleString('en-IN');

function Calculator({ buildKey, onSelect }) {
  return (
    <section className="plan-cost" id="project-estimate" aria-labelledby="cost-title">
      <div className="plan-wrap">
        <span className="plan-tag">Project cost calculator</span>
        <h2 id="cost-title">Estimate your <em>project cost</em></h2>
        <p className="cost-intro">Choose a project type, then tell us what you need. Your estimate updates as you go.</p>
        <div className="cost-types" role="group" aria-label="Project type">
          {Object.entries(builds).map(([key, { name, icon: Icon }]) => (
            <label key={key}>
              <input type="radio" name="project-kind" checked={key === buildKey} onChange={() => onSelect(key)} />
              <Icon size={22} aria-hidden="true" />{name}
            </label>
          ))}
        </div>
        <ScopeEstimate key={buildKey} buildKey={buildKey} />
      </div>
    </section>
  );
}

function ScopeEstimate({ buildKey }) {
  const build = builds[buildKey];
  const scope = scopes[buildKey];
  const [answers, setAnswers] = useState(() => scope.questions.map(() => 0));
  const [quantity, setQuantity] = useState(scope.size?.initial);
  const [selected, setSelected] = useState([]);
  const [priority, setPriority] = useState(false);
  const [custom, setCustom] = useState('');
  const choices = scope.questions.map(([, options], index) => options[answers[index]]);
  const other = choices[0][0].startsWith('Other');
  const included = scope.inclusions?.[answers[0]];
  const modules = scope.modules?.[answers[0]] || [];
  const count = Number(quantity);
  const valid = !scope.size || (Number.isSafeInteger(count) && count >= 1 && count <= 1000000);
  const sizeLabel = scope.size && count + ' ' + scope.size.unit + (count === 1 ? '' : 's');
  const quantityCost = valid ? sizeFee(buildKey, count) : 0;
  const base = build.cost.map(price => price + choices[0][1]);
  const adjustments = [...choices.slice(1), ...selected];
  if (sizeLabel) adjustments.unshift([sizeLabel, quantityCost]);
  const extrasCost = adjustments.reduce((sum, [, price]) => sum + price, 0);
  const subtotal = [base[0] + extrasCost, base[1] + 1.4 * extrasCost];
  const range = prices => prices.map(money).join(' – ');
  const total = range(subtotal.map(price => price * (priority ? 1.2 : 1)));
  const baseWeeks = build.weeks.map(week => Math.max(2, week + Math.ceil((choices[0][1] + extrasCost) / 25)));
  const timeline = fast => baseWeeks.map(week => week - Number(fast)).join('–') + ' weeks';
  const message = [
    build.name, ...choices.map(([label]) => label), other && custom.trim(), included, sizeLabel,
    ...selected.map(([label]) => label), priority ? 'Priority delivery' : 'Standard delivery',
    'Indicative estimate ' + total,
  ].filter(Boolean).join(' · ');

  function choose(index, value) {
    if (index === 0 && scope.modules) {
      setSelected(selected.filter(item => scope.extras.includes(item)));
    }
    setAnswers(answers.map((answer, i) => i === index ? value : answer));
  }

  return (
    <div className="cost-layout">
      <div className="cost-options">
        <div className="scope-fields">
          {scope.questions.map(([question, options], index) => (
            <label key={question}>{question}
              <select value={answers[index]} onChange={event => choose(index, Number(event.target.value))}>
                {options.map(([name], i) => <option key={name} value={i}>{name}</option>)}
              </select>
            </label>
          ))}
          {scope.size && (
            <label>{scope.size.label}
              <input type="number" inputMode="numeric" min="1" max="1000000" step="1" value={quantity}
                aria-invalid={!valid} aria-describedby="scope-hint" onChange={event => setQuantity(event.target.value)} />
            </label>
          )}
          {other && <label>What do you have in mind?
            <input type="text" value={custom} maxLength={300} onChange={event => setCustom(event.target.value)} placeholder="Describe the main task" />
          </label>}
        </div>
        {scope.size && <p id="scope-hint">{valid ? scope.size.hint : 'Enter a whole number between 1 and 1,000,000.'}</p>}
        {included && <div className="scope-included"><Check size={18} />{scope.modules ? 'Included in the base system: ' : ''}{included}</div>}
        <fieldset>
          <legend>{scope.modules ? 'Which modules do you need?' : 'Optional features'}</legend>
          <div className="cost-extras">
            {[...modules, ...scope.extras].map(item => (
              <label key={item[0]}>
                <input type="checkbox" checked={selected.includes(item)}
                  onChange={event => setSelected(event.target.checked ? [...selected, item] : selected.filter(option => option !== item))} />
                <span>{item[0]}<small>+{range([item[1], item[1] * 1.4])}</small></span>
              </label>
            ))}
          </div>
        </fieldset>
      </div>
      <aside className="cost-summary" aria-label="Project estimate">
        <div className="cost-head" role="status" aria-atomic="true">
          <span className="plan-tag">Your estimate in INR</span>
          <strong className="plan-price">{valid ? total : 'Check quantity'}</strong>
          {valid && <span className="plan-time"><Clock3 size={17} />Estimated delivery in {timeline(priority)}</span>}
        </div>
        {valid && <div className="cost-details">
          <h3>Cost breakdown</h3>
          <dl>
            <div><dt>{choices[0][0]}</dt><dd>{range(base)}</dd></div>
            {adjustments.filter(([label, price]) => price || label === sizeLabel).map(([label, price]) => (
              <div key={label}><dt>{label}</dt><dd>{price ? '+' + range([price, price * 1.4]) : 'Included'}</dd></div>
            ))}
            {priority && <div><dt>Priority fee</dt><dd>+{range(subtotal.map(price => price * 0.2))}</dd></div>}
          </dl>
          <fieldset>
            <legend>Delivery speed</legend>
            {[false, true].map(fast => (
              <label key={String(fast)}>
                <input type="radio" name="delivery" checked={priority === fast} onChange={() => setPriority(fast)} />
                {fast ? 'Priority (+20%)' : 'Standard'}<span>{timeline(fast)}</span>
              </label>
            ))}
          </fieldset>
          <Link className="plan-action" to="/get-a-free-quote" state={{ estimate: { projectType: build.type, maxTime: timeline(priority), message } }}>Request a detailed quote <ArrowRight size={18} /></Link>
          <p>Indicative development cost, excluding third-party fees. We confirm pricing and timing after reviewing your brief.</p>
        </div>}
      </aside>
    </div>
  );
}

/* Prior shared calculator
function Calculator({ buildKey, onSelect }) {
  const build = builds[buildKey];
  const [count, setCount] = useState(build.count);
  const [previousBuild, setPreviousBuild] = useState(buildKey);
  const [features, setFeatures] = useState([]);
  const [priority, setPriority] = useState(false);
  if (previousBuild !== buildKey) {
    setPreviousBuild(buildKey);
    setCount(build.count);
    setFeatures([]);
    setPriority(false);
  }
  const quantity = count + ' ' + (count === 1 ? 'workflow' : build.unit);
  const units = count - build.count;
  const unitCost = buildKey === 'ai' ? 18 : 4;
  const featureCost = features.reduce((sum, feature) => sum + feature.cost, 0);
  const scope = units * unitCost + featureCost;
  const subtotal = [build.cost[0] + scope, build.cost[1] + scope * 1.4];
  const standardWeeks = build.weeks.map(week => week + Math.ceil(scope / 25));
  const timeline = standardWeeks.map(week => week - Number(priority)).join('\u2013') + ' weeks';
  const range = subtotal.map(price => money(price * (priority ? 1.2 : 1))).join(' \u2013 ');
  const message = [build.name, quantity, ...features.map(f => f.name), priority ? 'Priority delivery' : 'Standard delivery', 'Indicative estimate ' + range].join(' · ');
  const hints = {
    website: 'A typical 5-page site has Home, About, Services, Work and Contact.',
    store: 'Count page layouts like catalogue, product, cart and checkout. Products can share one layout.',
    software: 'Count distinct screens like a dashboard, records list and reporting view.',
    app: 'Count each unique screen once, such as sign-in, home or profile.',
    ai: 'One workflow is one task, such as sending a follow-up email after an enquiry.',
  };
  const limit = buildKey === 'ai' ? 8 : 30;
  const baseSize = build.count === 1 ? '1 workflow' : build.count + ' ' + build.unit;
  const basePrice = build.cost.map(money).join(' \u2013 ');
  const extraRange = cost => '+' + money(cost) + ' \u2013 ' + money(cost * 1.4);
  const rushFee = subtotal.map(price => money(price * 0.2)).join(' \u2013 ');

  return (
    <section className="plan-cost" id="project-estimate" aria-labelledby="cost-title">
      <div className="plan-wrap">
        <span className="plan-tag">Project cost calculator</span>
        <h2 id="cost-title">Estimate your <em>project cost</em></h2>
        <p className="cost-intro">Choose a project and adjust the options to see your price and timeline. No contact details needed.</p>
        <div className="cost-layout">
          <div className="cost-options">
            <fieldset>
              <legend><span>1</span> What do you want to build?</legend>
              <div className="cost-types">
                {Object.entries(builds).map(([key, { name, icon: Icon }]) => (
                  <label key={key}>
                    <input type="radio" name="project-kind" checked={key === buildKey} onChange={() => onSelect(key)} />
                    <Icon size={23} aria-hidden="true" />{name}
                  </label>
                ))}
              </div>
            </fieldset>
            <fieldset>
              <legend><span>2</span> How many {build.unit} do you need?</legend>
              <div className="cost-size">
                <div>
                  <p id="size-hint">{hints[buildKey]}</p>
                  <small>Base price includes {baseSize}. Each extra {build.unit.slice(0, -1)} costs {money(unitCost)}–{money(unitCost * 1.4)}.</small>
                </div>
                <div className="cost-counter">
                  <button type="button" disabled={count === build.count} aria-label="Decrease quantity" onClick={() => setCount(count - 1)}>−</button>
                  <select value={count} aria-label={'Number of ' + build.unit} aria-describedby="size-hint" onChange={event => setCount(Number(event.target.value))}>
                    {Array.from({ length: limit - build.count + 1 }, (_, i) => <option key={i}>{build.count + i}</option>)}
                  </select>
                  <button type="button" disabled={count === limit} aria-label="Increase quantity" onClick={() => setCount(count + 1)}>+</button>
                </div>
              </div>
            </fieldset>
            <fieldset>
              <legend><span>3</span> Which extras do you need?</legend>
              <p>Select all that apply, or skip this step.</p>
              <div className="cost-extras">
                {extras.map(feature => (
                  <label key={feature.name}>
                    <input type="checkbox" checked={features.includes(feature)}
                      onChange={event => setFeatures(event.target.checked ? [...features, feature] : features.filter(item => item !== feature))} />
                    <span>{feature.name}<small>{extraRange(feature.cost)}</small></span>
                  </label>
                ))}
              </div>
            </fieldset>
          </div>
          <aside className="cost-summary" aria-label="Project estimate">
            <div className="cost-head" role="status" aria-atomic="true">
              <span className="plan-tag">Your estimate in INR</span>
              <strong className="plan-price">{range}</strong>
              <span className="plan-time"><Clock3 size={17} />Estimated delivery in {timeline}</span>
            </div>
            <div className="cost-details">
              <h3>Cost breakdown</h3>
              <dl>
                <div><dt>{build.name} · {baseSize}</dt><dd>{basePrice}</dd></div>
                <div><dt>Extra {build.unit} ({units})</dt><dd>{units ? extraRange(units * unitCost) : money(0)}</dd></div>
                <div><dt>Add-ons ({features.length})</dt><dd>{featureCost ? extraRange(featureCost) : money(0)}</dd></div>
                {priority && <div><dt>Priority fee</dt><dd>+{rushFee}</dd></div>}
              </dl>
              <fieldset>
                <legend>Delivery speed</legend>
                {[false, true].map(fast => (
                  <label key={String(fast)}>
                    <input type="radio" name="delivery" checked={priority === fast} onChange={() => setPriority(fast)} />
                    {fast ? 'Priority (+20%)' : 'Standard'}
                    <span>{standardWeeks.map(week => week - Number(fast)).join('–')} weeks</span>
                  </label>
                ))}
              </fieldset>
              <Link className="plan-action" to="/get-a-free-quote" state={{ estimate: { projectType: build.type, maxTime: timeline, message } }}>Request a detailed quote <ArrowRight size={18} /></Link>
              <p>Your selections carry over to the quote form. We confirm the final price after reviewing your brief.</p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

*/
/* Previous calculator layout
  return (
    <section className="plan-cost" id="project-estimate">
      <div className="plan-wrap">
        <span className="plan-tag">Project cost calculator</span>
        <h2>What could your project <em>cost?</em></h2>
        <div className="plan-columns">
          <div>
            <h3>What would you like to build?</h3>
            <div className="plan-types">
              {Object.entries(builds).map(([key, { name, icon: Icon }]) => (
                <button key={key} aria-pressed={key === buildKey} onClick={() => onSelect(key)}><Icon size={22} />{name}</button>
              ))}
            </div>
            <label className="plan-range">Number of {build.unit}<strong>{count}</strong>
              <input type="range" min={build.count} max={buildKey === 'ai' ? 8 : 30} value={count} onChange={event => setCount(Number(event.target.value))} />
            </label>
            <h3>Optional features</h3>
            <div className="plan-checks">
              {extras.map(feature => <label key={feature.name}><input type="checkbox" checked={features.includes(feature)}
                onChange={event => setFeatures(event.target.checked ? [...features, feature] : features.filter(item => item !== feature))} />{feature.name}</label>)}
            </div>
            <label className="plan-priority"><input type="checkbox" checked={priority} onChange={event => setPriority(event.target.checked)} />Priority delivery · 1 week sooner (+20%)</label>
          </div>
          <aside className="plan-total">
            <div aria-live="polite">
              <span className="plan-tag">Estimated investment</span>
              <strong className="plan-price">{range}</strong>
              <span className="plan-time"><Clock3 size={18} />{timeline}</span>
              <p>{build.name} · {quantity} · {priority ? 'Priority' : 'Standard'} delivery</p>
              {features.map(f => <div className="plan-feature" key={f.name}><Check size={16} />{f.name}</div>)}
            </div>
            <div>
              <p>Planning estimate in INR. We confirm scope, pricing and delivery dates after reviewing your brief.</p>
              <Link className="plan-action" to="/get-a-free-quote" state={{ estimate: { projectType: build.type, maxTime: timeline, message } }}>Get my detailed proposal <ArrowRight size={18} /></Link>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

*/

const deliveryModes = [
  { name: 'Home delivery', field: 'Delivery address', value: 'Kolkata, 700001', fee: 60,
    brief: 'Collect a shipping address, check the PIN code and show the delivery fee before payment.',
    review: 'Verify the shipping fee and the delivery address on the order.',
    launch: 'Confirm the courier receives the shipping address' },
  { name: 'Store pickup', field: 'Pickup location', value: 'Kolkata store', fee: 0,
    brief: 'Let buyers choose a pickup location, skip the shipping form and send a collection notice.',
    review: 'Verify that the pickup location replaces the shipping address and the delivery fee is zero.',
    launch: 'Confirm the store receives a pickup notification' },
];

const processCopy = [
  ['Decide what the first order needs', 'We walk through a purchase with you, from choosing a product to receiving it. Your delivery method changes what we need to build at checkout.', 'A project brief listing the customer steps and the features you approve for launch.'],
  ['Agree on what happens each week', 'We turn the brief into milestones. Before work starts, you review the scope, cost and what you’ll be able to test at each milestone.', 'A written proposal with deliverables, review dates and payment milestones.'],
  ['Try checkout before we build it', 'You try a clickable prototype and tell us what feels confusing. Change the quantity in this example to see what the buyer pays before placing an order.', 'An approved design for the product page, cart and checkout.'],
  ['See how the store handles a problem', 'We build the approved flow on a private test site. You can try a successful order, a declined payment or an item going out of stock without spending money.', 'A test link and a report showing what passed, what failed and what we fixed.'],
  ['Check the store before it goes live', 'We place a test order together, verify notifications and show your team how to manage the store. Try the handover checklist to see what needs sign-off.', 'Store access, source code, a handover guide and a support plan.'],
];

function Journey() {
  const [index, setIndex] = useState(0);
  const [mode, setMode] = useState(0);
  const [week, setWeek] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [scenario, setScenario] = useState(null);
  const [done, setDone] = useState([]);
  const delivery = deliveryModes[mode];
  const total = '₹' + (quantity * 450 + delivery.fee).toLocaleString('en-IN');
  const [title, explanation, outcome] = processCopy[index];
  const milestones = [
    ['Catalogue', 'Open a product, choose a pack size and add it to the cart. Check the photos and prices.'],
    ['Checkout', delivery.review],
    ['Order confirmation', 'Place a test order. Match the order number in the buyer’s email to the one in the admin dashboard.'],
  ];
  const tests = [
    ['Payment succeeds', 'Order confirmed', 'The buyer receives a receipt for ' + total + '. The store records one paid order for ' + delivery.name.toLowerCase() + '.'],
    ['Payment fails', 'Payment declined', 'The buyer can retry with the same cart. No paid order is created and stock stays available.'],
    ['Item sells out', 'Checkout paused', 'The buyer sees which item sold out before payment. They can remove it or return to the catalogue.'],
  ];
  const checklist = ['Verify the test order and receipt for ' + total, delivery.launch, 'Check admin access and the handover guide'];
  const StageIcon = stages[index].icon;

  function selectStage(next) {
    setIndex(next);
    setScenario(null);
  }

  return (
    <section id="how-i-work" className="plan-blue store-walk" aria-labelledby="walk-title">
      <div className="plan-wrap">
        <span className="plan-tag">Our process</span>
        <h2 id="walk-title">From first call to launch</h2>
        <div className="plan-steps" role="group" aria-label="Project stages">
          {stages.map(({ name, icon: Icon }, i) => (
            <button key={name} type="button" aria-pressed={i === index} onClick={() => selectStage(i)}>
              <Icon size={20} aria-hidden="true" />{name}
            </button>
          ))}
        </div>
        <div className="plan-journey">
          <div className="walk-copy">
            <span className="plan-tag">Online store example · Step {index + 1} of {stages.length}</span>
            <h3>{title}</h3>
            <p>{explanation}</p>
            <p className="walk-output"><Check size={18} /><span><strong>You get</strong> {outcome}</span></p>
          </div>
          <div className="walk-demo">
            <JourneyVisual index={index} mode={mode} week={week} quantity={quantity}
              scenario={scenario} total={total} done={done} />
            <div className="walk-heading"><StageIcon size={20} />{['How will customers get their order?', 'Explore a sample three-week plan', 'Try the cart', 'Run a checkout test', 'Try the launch checklist'][index]}</div>
            {index > 0 && <p className="walk-context">{delivery.name} · Sample store</p>}
            {index === 0 && <>
              <div className="walk-choices">
                {deliveryModes.map((item, i) => <button key={item.name} aria-pressed={mode === i}
                  onClick={() => { setMode(i); setDone([]); }}>{item.name}</button>)}
              </div>
              <div className="walk-result" role="status"><strong>Your checkout brief</strong>{delivery.brief}</div>
              <p>This choice carries through the next four steps.</p>
            </>}
            {index === 1 && <>
              <div className="walk-choices">
                {milestones.map(([name], i) => <button key={name} aria-pressed={week === i} onClick={() => setWeek(i)}>Week {i + 1}</button>)}
              </div>
              <div className="walk-result" role="status"><strong>{milestones[week][0]} review</strong>{milestones[week][1]}</div>
            </>}
            {index === 2 && <>
              <div className="walk-line"><strong>Green cardamom · 100 g</strong>
                <div className="walk-quantity">
                  <button aria-label="Remove one pack" disabled={quantity === 1} onClick={() => { setQuantity(quantity - 1); setDone([]); }}>−</button>
                  {quantity}
                  <button aria-label="Add one pack" disabled={quantity === 10} onClick={() => { setQuantity(quantity + 1); setDone([]); }}>+</button>
                </div>
              </div>
              <div className="walk-line"><span>{delivery.field}</span>{delivery.value}</div>
              <div className="walk-line"><span>{quantity} × ₹450 + ₹{delivery.fee} delivery</span><strong role="status">Total {total}</strong></div>
            </>}
            {index === 3 && <>
              <div className="walk-choices">
                {tests.map(([name], i) => <button key={name} aria-pressed={scenario === i} onClick={() => setScenario(i)}>{name}</button>)}
              </div>
              <div className="walk-result" role="status">
                {scenario === null ? <>Choose a test to see what happens to the buyer’s cart and the store’s order records.</> :
                  <><strong>{tests[scenario][1]}</strong>{tests[scenario][2]}</>}
              </div>
            </>}
            {index === 4 && <>
              {checklist.map((item, i) => <label key={item} className="walk-check">
                <input type="checkbox" checked={done.includes(i)} onChange={event => setDone(event.target.checked ? [...done, i] : done.filter(value => value !== i))} />
                {item}
              </label>)}
              <p role="status">{done.length === checklist.length ? 'All sample checks complete. The store is ready for your sign-off.' : done.length + ' of ' + checklist.length + ' checks complete'}</p>
            </>}
          </div>
          <div className="walk-actions">
            {index > 0 && <button className="walk-back" aria-label={'Back to ' + stages[index - 1].name} onClick={() => selectStage(index - 1)}><ArrowLeft size={18} /></button>}
            {index < stages.length - 1
              ? <button className="plan-action" onClick={() => selectStage(index + 1)}>Next · {stages[index + 1].name}<ArrowRight size={18} /></button>
              : <Link className="plan-action" to="/contact-us">Discuss your project <ArrowRight size={18} /></Link>}
          </div>
        </div>
      </div>
    </section>
  );
}

/* Alternate connected timeline
function Journey() {
  const [index, setIndex] = useState(0);
  const stage = stages[index];
  const StageIcon = stage.icon;
  const rowIcons = [
    [Target, ShoppingBag, Gift],
    [CalendarDays, CalendarDays, CalendarDays],
    [],
    [CreditCard, RotateCcw, PackageX],
    [KeyRound, GraduationCap, Activity],
  ];
  return (
    <section id="how-i-work" className="plan-blue journey" aria-labelledby="journey-title">
      <div className="plan-wrap">
        <header className="journey-title">
          <span className="plan-tag">Our process</span>
          <h2 id="journey-title">From first call <span>to launch</span></h2>
        </header>
        <div className="journey-track" role="group" aria-label="Explore project stages">
          {stages.map(({ name, icon: Icon }, i) => (
            <button key={name} type="button" aria-pressed={index === i} aria-controls="journey-detail"
              className={i < index ? 'past' : ''} onClick={() => setIndex(i)}>
              <span><Icon size={22} aria-hidden="true" /></span>
              {i === 3 ? <><b className="journey-long">{name}</b><b className="journey-short">Dev &amp; QA</b></> : name}
            </button>
          ))}
        </div>
        <div className="journey-detail" id="journey-detail" aria-live="polite">
          <div className="journey-copy">
            <span className="plan-tag">Online store example &#183; Step {index + 1} of {stages.length}</span>
            <h3>{stage.title}</h3>
            <p>{stage.text}</p>
            <div className="journey-actions">
              {index > 0 && <button type="button" className="journey-back" aria-label={'Back to ' + stages[index - 1].name}
                onClick={() => setIndex(index - 1)}><ArrowLeft size={19} /></button>}
              {index < stages.length - 1
                ? <button type="button" className="plan-action" onClick={() => setIndex(index + 1)}>Next &#183; {stages[index + 1].name}<ArrowRight size={18} /></button>
                : <Link className="plan-action" to="/contact-us">Discuss your project <ArrowRight size={18} /></Link>}
            </div>
          </div>
          <div className="journey-sheet" key={stage.name}>
            <div className="journey-sheet-title">
              <StageIcon size={21} aria-hidden="true" />
              <strong>{stage.file}</strong>
              <span>Sample</span>
            </div>
            {stage.image
              ? <img loading="lazy" src={'/images/projects/' + stage.image + '.webp'} alt="Buy Elaichi storefront on three devices" />
              : <dl>{stage.rows.map((row, i) => {
                  const [label, detail] = row.split(' / ');
                  const Icon = rowIcons[index][i];
                  return (
                    <div key={label}>
                      <dt><Icon size={18} aria-hidden="true" />{label}</dt>
                      <dd>{detail}</dd>
                    </div>
                  );
                })}</dl>}
          </div>
        </div>
      </div>
    </section>
  );
}

*/
/* Prior timeline layout
function Journey() {
  const [index, setIndex] = useState(0);
  const stage = stages[index];
  return (
    <section id="how-i-work" className="plan-blue">
      <div className="plan-wrap">
        <span className="plan-tag">Our process</span>
        <h2>From first call to launch</h2>
        <div className="plan-steps">
          {stages.map(({ name, icon: Icon }, i) => <button key={name} aria-pressed={index === i} onClick={() => setIndex(i)}><Icon size={20} />{name}</button>)}
        </div>
        <div className="plan-journey" aria-live="polite">
          <div>
            <span className="plan-tag">Online store example · Step {index + 1} of 5</span>
            <h3>{stage.title}</h3><p>{stage.text}</p>
            {index < stages.length - 1
              ? <button className="plan-action" onClick={() => setIndex(index + 1)}>Next · {stages[index + 1].name}<ArrowRight size={18} /></button>
              : <Link className="plan-action" to="/contact-us">Discuss your project <ArrowRight size={18} /></Link>}
          </div>
          <div className="plan-file">
            <strong><FileText size={19} />{stage.file}</strong>
            {stage.image ? <img loading="lazy" src={'/images/projects/' + stage.image + '.webp'} alt="Buy Elaichi storefront on three devices" />
              : stage.rows.map(row => { const [label, detail] = row.split(' / '); return <div key={label}><b>{label}</b><span>{detail}</span></div>; })}
          </div>
        </div>
      </div>
    </section>
  );
}

*/
export default React.memo(function ProjectPlanner({ children }) {
  const [goal, setGoal] = useState(goals[0]);
  const [build, setBuild] = useState('website');
  const estimate = useRef(null);
  return (
    <>
    <div className="nd-planner">
      <div ref={estimate} tabIndex={-1} className="plan-anchor">
        <Calculator buildKey={build} onSelect={setBuild} />
      </div>

      <section className="plan-blue">
        <div className="plan-wrap">
          <span className="plan-tag">Find a solution</span>
          <h2>What’s holding your business back?</h2>
          <div className="plan-goals">
            <div className="plan-options">
              {goals.map(item => <button key={item.goal} aria-pressed={goal === item} onClick={() => setGoal(item)}>{item.goal}<ArrowRight size={18} /></button>)}
            </div>
            <div className="plan-result" aria-live="polite">
              <div>
                <span className="plan-tag">Recommended solution</span>
                <h3>{goal.title}</h3><p>{goal.text}</p>
              </div>
              {goal.image ? <img loading="lazy" src={'/images/projects/' + goal.image + '.webp'} alt={goal.example} /> : React.createElement(builds[goal.build].icon, { size: 88, strokeWidth: 1, 'aria-hidden': true })}
              <div className="plan-links">
                <button className="plan-action" onClick={() => { setBuild(goal.build); estimate.current.focus({ preventScroll: true }); estimate.current.scrollIntoView(); }}>Estimate this project <ArrowRight size={17} /></button>
                <Link to={goal.link || '/case-studies/' + goal.slug}>Explore {goal.example} ↗</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
    {children}
    <div className="nd-planner"><Journey /></div>
    </>
  );
});

