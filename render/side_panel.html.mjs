import { main, } from '../bronze/debug/index.mjs';
import { html, Success, } from '../bronze/templ/html/index.mjs';

const scss=new Success()
  .reset('*', 'color: rgba(55,55,55,1.0)', 'font-family: sans-serif',
    'overflow-wrap: anywhere', 'font-size: var(--font-size, 1rem)', 'opacity: var(--opacity)' )
  .classify('flex-col', 'max-width: var(--max-width, 100%)', 'display: flex', 'flex-direction: column', 'gap: 0.5rem')
  .classify('flex-row', 'max-width: var(--max-width, 100%)', 'display: flex', 'flex-direction: row', 'gap: 0.5rem', 'align-items: center')
  .classify('flex-row-start', 'align-items: flex-start')
  .classify('vertical-top', 'vertical-align: top')
  .classify('vertical-middle', 'vertical-align: middle')
  .classify('vertical-bottom', 'vertical-align: bottom')
  .classify('inline', 'display: inline')
  .classify('block', 'margin: 0.5rem', 'padding: 0.5rem', 'background-color: rgba(253,253,253,1.0)')
  .classify('border', 'border-style: solid', 'border-width: 1px',
    'border-color: rgba(55,55,55,0.3)' )
  .classify('border-round', 'border-radius: 10rem')
  .classify('bar', 'margin-top: 0.5rem', 'margin-bottom: calc(0.5rem - 1px)',
    'border-bottom-style: solid', 'border-bottom-width: 1px', 'border-bottom-color: rgba(55,55,55,0.1)',
    'height: 0', 'width: 100%' )
  .classify('sticky', 'position: sticky').classify('fixed', 'position: fixed')
  .classify('relative', 'position: relative').classify('absolute', 'position: absolute')
  .classify('static', 'position: static')
  .classify('pos-top', 'top: 0').classify('pos-bottom', 'bottom: 0')
  .classify('pos-left', 'left: 0').classify('pos-right', 'right: 0')
  .classify('pos-top-margin', 'top: 1rem')
  .classify('pos-bottom-margin', 'bottom: 1rem')
  .classify('shadow', 'box-shadow: 0 0 1rem 1px rgba(55,55,55,0.3)')
  .classify('margin-auto', 'margin: auto')
  .classify('top', 'margin-bottom: auto').classify('bottom', 'margin-top: auto')
  .classify('center', 'margin-left: auto', 'margin-right: auto')
  .classify('middle', 'margin-top: auto', 'margin-bottom: auto')
  .classify('merge', 'display: flex')
  .classify('merge-top', 'margin-bottom: 0', 'border-bottom-width: 0',
    'border-bottom-left-radius: 0', 'border-bottom-right-radius: 0' )
  //.classify('merge-middle', 'margin-top: 0', 'border-top-width: 0', 'margin-bottom: 0', 'border-bottom-width: 0')
  .classify('merge-bottom', 'margin-top: 0', 'border-top-width: 0',
    'border-top-left-radius: 0', 'border-top-right-radius: 0' )
  .classify('merge-left', 'margin-right: 0', 'border-right-width: 0',
    'border-top-right-radius: 0', 'border-bottom-right-radius: 0' )
  .classify('merge-right', 'margin-left: 0', 'border-left-width: 0',
    'border-top-left-radius: 0', 'border-bottom-left-radius: 0' )
  .classify('scroll', 'overflow: auto')
  .classify('button', 'padding: 0.2rem', 'border-radius: 0.2rem', 'font-weight: bold',
    '--font-size: 0.8rem', 'min-width: calc(1lh + 0.4rem)', 'cursor: pointer' )
  //.classify('button-sign', '--font-size: 1rem')
  .classify('warn-emoji', 'content: "⚠️ "')
  .classify('info-emoji', 'content: "ℹ️ "')
  .classify('nice-emoji', 'content: "✅ "')
  .classify('input', 'min-width: 70vw',  'max-width: 70vw', 'font-weight: normal')
  .classify('textarea', 'min-height: calc(0.4rem + var(--cols) * 1rem)', 'max-height: 20vh', 'resize: none')
  .classify('color0', `background: linear-gradient(135deg, rgba(20, 130, 85, 1.0) 0%,
     rgba(31, 181, 115, 1.0) 45%, rgba(55, 200, 150, 1.0) 70%, rgba(45, 160, 180, 1.0) 100%)` )
  .classify('color1', 'background-color: rgba(31,181,115,0.0)',
    'border-color: rgba(31,181,115,1.0)', 'color: rgba(253,253,253,1.0)', 'color: rgba(31,181,115,1.0)' )
  .classify('color2', 'background-color: rgba(45,115,210,0.0)',
    'border-color: rgba(45,115,210,1.0)', 'color: rgba(253,253,253,1.0)', 'color: rgba(45,115,210,1.0)' )
  .classify('color3', 'background-color: rgba(220,70,70,0.0)',
    'border-color: rgba(220,70,70,1.0)', 'color: rgba(253,253,253,1.0)', 'color: rgba(220,70,70,1.0)' )
  // .classify('color9', 'background-color: rgba(220,220,220,1.0)',
  //   'border-color: rgba(220,220,220,1.0)', 'color: rgba(55,55,55,1.0)' ) 
  // .classify('color9', 'background-color: rgba(220,220,220,0.0)',
  //  'border-color: rgba(220,220,220,1.0)', 'color: rgba(55,55,55,1.0)', 'color: rgba(220,220,220,1.0)' ) 
  .classify('color9', 'background-color: rgba(55,55,55,0.0)',
   'border-color: rgba(55,55,55,1.0)', 'color: rgba(253,253,253,1.0)', 'color: rgba(55,55,55,1.0)' ) 
  .classify('colon', 'content: ": "')
  .classify('pre-wrap', 'overflow-wrap: normal', 'white-space: pre-wrap')
  .classify('nowrap', 'overflow-wrap: normal', 'white-space: nowrap')
  .classify('break-word', 'overflow-wrap: break-word', 'white-space: normal' )
  .classify('required', html`content: '*'`, 'color: red')
  .classify('hidden', 'display: none')
  .classify('modal-display', 'position: fixed', 'top: 0', 'z-index: 80',
    'height: 100vh', 'width: 100%', 'background-color: rgba(55,55,55,0.5)')
  .classify('modal-item', 'max-height: 80vh')
  .classify('app-theme', 'content: ""', 'height: 1rem', 'display: block', 'z-index: 100' )
  .classify('app-back', 'background-image: url("icon.png")', 'background-size: contain',
     'background-position: center', 'background-repeat: no-repeat' )
  .classify('body', 'min-height: 100vh', 'background-color: rgba(253,253,253,1.0)' )
  //.themify(html`body > * > *`, 'any-item')
  .themify('.col', 'flex-col')
  .themify('.row', 'flex-row')
  .themify('.row-start', 'flex-row', 'flex-row-start')
  .themify('.col-shadow', 'flex-col', 'shadow')
  .themify('.row-shadow', 'flex-row', 'shadow')
  .themify('.col-border', 'flex-col', 'border')
  .themify('.row-border', 'flex-row', 'border')
  .themify('.block-col', '.col', 'block')
  .themify('.block-row', '.row', 'block')
  .themify('.block-col-shadow', '.block-col', 'shadow')
  .themify('.block-row-shadow', '.block-row', 'shadow')
  .themify('.block-col-border', '.block-col', 'border')
  .themify('.block-row-border', '.block-row', 'border')
  .themify('.bar', 'bar', 'flex-row')
  .themify('.margin', 'center', 'middle')
  .themify('button', 'button')
  .themify('.button-color1', 'border', 'button', 'color1', 'nowrap')
  .themify('.button-color2', 'border', 'button', 'color2', 'nowrap')
  .themify('.button-color3', 'border', 'button', 'color3', 'nowrap')
  .themify('.button-color9', 'border', 'button', 'color9', 'nowrap')
  .themify('.button-color9-shadow', '.button-color9', 'shadow', 'nowrap')
  //.themify('.button-sign-color1', 'border', 'button', 'color1')
  .themify('tr', 'vertical-top')
  .themify('pre', 'pre-wrap')
  .themify('.nowrap', 'nowrap')
  .themify('.baloon', 'relative')
  //.themify('.baloon > *', 'absolute', 'block', 'border', 'border-round')
  .themify(html`.baloon > *`, 'absolute', 'hidden', 'break-word')
  .themify(html`.baloon > *:not(:empty)`, 'flex-row', 'block', 'border')
//  .themify('.warn', 'hidden')
//  .themify('.info', 'hidden')
//  .themify('.nice', 'hidden')
//  .themify('.warn:not(:empty)', 'flex-row')
//  .themify('.info:not(:empty)', 'flex-row')
//  .themify('.nice:not(:empty)', 'flex-row')
  .themify('.warn::before', 'warn-emoji')
  .themify('.info::before', 'info-emoji')
  .themify('.nice::before', 'nice-emoji')
  .themify('input', 'border', 'button', 'input')
  .themify('select', 'border', 'button', 'input')
  .themify('.button-select', 'select', 'color1', 'border-round')
  .themify('textarea', 'border', 'button', 'input', 'textarea')
  .themify('.input-item', 'input')
  .themify('.run-output', 'border', 'button', 'input', 'textarea', 'scroll')
  .themify('label', 'button', 'input', 'nowrap')
  .themify('label.required::after', 'required')
  .themify('legend', 'label')
  .themify('summary', 'label')
  // .themify('dt', 'inline', 'nowrap').themify('dd', 'inline')
  .themify('.merge', 'merge')
  .themify('.merge-top', 'merge-top')
  .themify('.merge-middle', 'merge-top', 'merge-bottom')
  .themify('.merge-bottom', 'merge-bottom')
  .themify('.merge-left', 'merge-left')
  .themify('.merge-right', 'merge-right')
  .themify('.merge-center', 'merge-left', 'merge-right')
  .themify('.modal', 'hidden')
  .themify('.modal:not(:empty)', 'modal-display', 'flex-col')
  .themify(html`.modal:not(:empty) > *`, 'center', 'middle', 'scroll')
  .themify(html`.modal > *`, 'modal-item')
  .themify('body::before', 'app-theme', 'sticky', 'pos-top', 'color0')
  .themify('body', 'body')
  .themify('header', 'sticky', 'pos-top-margin')
  .themify('footer', 'sticky', 'pos-bottom', 'app-back')
const html_css=scss.html;

const handle=await main(()=>{
  const html_head=html.head({
    title: 'Evergreen Leaflet - 枯れないガイドブック',
    metas: [
      { charset: 'UTF-8', },
    ],
    styles: [
      html_css,
    ],
  });
  const html_script=html.scripts([
    { src: 'side_panel.js', },
  ]);
console.log( (html`<!DOCTYOE html>
<html>
  <head>${html_head}</head>
  <body class='col'>
    <main id='display' class='col'>
    </main>
    <section id='modal' class='modal' data-onclick='hide-modal'></section>

    <div class='margin'></div>

    <footer class='block-row'>
      <!-- <div class='col'>
        <div class='margin' style='--font-size: 0.7rem'>Evergreen Leaflet</div>
        <div class='margin' style='--font-size: 0.6rem'>枯れないガイドブック</div>
      </div> -->
      <div class='margin'></div>

      <button class='button-color9-shadow' style='--font-size: 1rem'
        data-onclick='open-modal-settings'>=</button>
      </div>
    </footer>

    <template id='template-modal-settings'>
      <form class='block-col'
        data-onsubmit='update-settings'>
        <h1>共通設定</h1>
        <div class='margin'></div>

        <details class='col-border'>
          <summary style='--font-size: 0.8rem'>生成AI</summary>
          <template id='template-llm-setting'>
            <div data-render1='id' class='block-col-shadow'>
              <div class='row'>
                <div class='margin'></div>
                <button class='button-color3' style='--font-size: 1rem'
                  data-onclick='remove-llm-setting' data-render1='data-remove'>-</button>
              </div>

              <input type='hidden' name='prefix' data-render1='value'></input>

              <label data-render14='for' class='required'>名前</label>
              <input data-render14='id'
                type='text' data-render15='name' data-render16='value' required>
              </input>

              <label data-render2='for' class='required'>種類</label>
              <select data-render2='id'
                data-render3='name' data-render4='value' required>
                <option value='openai' selected>Open AI</option>
              </select>

              <label data-render5='for' class='required'>APIキー</label>
              <input data-render5='id'
                type='password' data-render6='name' data-render7='value' required>
              </input>

              <label data-render8='for' class='required'>使用可能なモデル(改行区切り)</label>
              <textarea data-render8='id' style='--cols: 5'
                data-render9='name' data-render10='value' cols='5' required></textarea>

              <details class='col input-item'>
                <summary style='--font-size: 0.8rem'>その他の設定</summary>
                <label data-render11='for'>カスタムURL</label>
                <textarea data-render11='id' style='--cols: 2'
                  data-render12='name' data-render13='value' cols='2'></textarea>
              </details>
            </div>
          </template>
          <div class='col'>
            <div id='slot-llm-settings' class='col load-llm-settings'></div>
            <div class='block-row'>
              <div class='margin'></div>
              <button id='button-add-llm-setting'
                class='button-color1' style='--font-size: 1rem'
                data-onclick='add-llm-setting'>+</button>
            </div>
          </div>
        </details>

        <div class='margin'></div>
        <div class='margin'></div>
        <button class='button-color2'
          type='submit'>保存</button>
      </form>
    </template>

    <template id='template-guides'>
      <header class='block-row'>
        <h1>ガイド一覧</h1>
        <div class='margin'></div>
        <button class='button-color1' style='--font-size: 1rem'
          data-onclick='open-modal-item-guide'>+</button>
      </header>
      <div class='bar'></div>
      <section id='item-guides' class='block-col load-item-guides'>
      </section>
    </template>
    <template id='template-item-guide'>
      <div class='block-row-shadow' data-render1='data-guideid'
        data-onclick='open-steps'>
        <div class='col'>
          <h1 style='--font-size: 0.8rem'
            data-render2='textContent' ></h1>
          <div style='--font-size: 0.6rem'
            data-render3='textContent'></div>
        </div>
        <div class='margin'></div>

        <button class='button-color2' style='--font-size: 0.95rem'
          data-render1='data-id' data-render2='data-title' data-render3='data-desc'
          data-kind='update' data-onclick='open-modal-item-guide'>✎</button>

        <button class='button-color3' style='--font-size: 1rem'
          data-render1='data-id' data-render2='data-title' data-render3='data-desc'
          data-kind='delete' data-onclick='open-modal-item-guide'>-</button>
      </div>
    </template>

    <template id='template-modal-item-guide'>
      <form class='block-col' data-render7='data-delete'
        data-onsubmit='mutate-item-guide'>
        <h1 data-render4='textContent'></h1>
        <input type='hidden' name='id' data-render1='value' required></input>

        <label for='input-title' class='required'>タイトル</label> 
        <input id='input-title' type='text' name='title' data-render2='value' required></input>

        <label for='textarea-desc'>説明</label> 
        <textarea id='textarea-desc' style='--cols: 5'
          name='desc' data-render3='value'></textarea>

        <div class='margin'></div>
        <div class='margin'></div>
        <button type='submit' data-render5='class'
          data-render6='textContent'></button>
      </form>
    </template>

    <template id='template-steps'>
      <section class='row'>
        <button style='--font-size: 1rem' data-onclick='open-guides'>←</button>
      </section>
      <header class='block-col'>
        <div class='row'>
          <h1 data-render2='textContent'></h1>
          <div class='margin'></div>
          <button class='button-color1' style='--font-size: 1rem'
            data-render1='data-guideid' data-onclick='open-runs'>${ '>' }</button>
        </div>
        <div style='--font-size: 0.8rem' data-render3='textContent'></div>
      </header>
      <div class='bar'></div>
      <section id='item-steps' class='block-col load-item-steps' data-render1='data-guideid'>
      </section>
    </template>
    <template id='template-item-step-top'>
      <div class='row'>
        <div class='bar'></div>
        <button class='button-color1' style='--font-size: 1rem'
          data-render1='data-guideid'
          data-onclick='open-modal-item-step'>+</button>
      </div>
    </template>
    <template id='template-item-step'>
      <div class='block-row-shadow' data-render1='data-guideid' data-render2='data-id'>
        <div class='col'>
          <h1 style='--font-size: 0.8rem' data-render3='textContent'></h1>

          <table>
            <tbody>
              <tr>
                <td class='nowrap' style='--font-size: 0.6rem'>操作説明: </td>
                <td style='--font-size: 0.6rem' data-render4='textContent'></td>
              </tr>
              <tr>
                <td class='nowrap' style='--font-size: 0.6rem'>取得する値: </td>
                <td style='--font-size: 0.6rem' data-render5='textContent'></td>
              </tr>
              <tr>
                <td class='nowrap' style='--font-size: 0.6rem'>テンプレート: </td>
                <td style='--font-size: 0.6rem' data-render6='textContent'></td>
              </tr>
            </tbody>
          </table>

        </div>
        <div class='margin'></div>

        <button class='button-color2'  style='--font-size: 0.95rem'
          data-kind='update' data-onclick='open-modal-item-step'>✎</button>

        <button class='button-color3'  style='--font-size: 1.0rem'
          data-kind='delete' data-onclick='open-modal-item-step'>-</button>
      </div>
      <div class='row'>
        <div class='bar'></div>
        <button class='button-color1' style='--font-size: 1rem'
          data-render1='data-guideid' data-render2='data-previd'
          data-onclick='open-modal-item-step'>+</button>
      </div>
    </template>

    <template id='template-modal-item-step'>
      <form class='block-col' data-render11='data-delete' data-onsubmit='mutate-item-step'>
        <h1 data-render8='textContent'></h1>
        <input type='hidden' name='guideid' data-render1='value' required></input>
        <input type='hidden' name='id' data-render2='value' required></input>
        <input type='hidden' name='previd' data-render3='value' required></input>

        <label for='textarea-url'>ページURL</label> 
        <textarea id='textarea-url' style='--cols: 2'
          name='url' data-render4='value' cols='2'></textarea>

        <label for='textarea-inst'>操作説明</label> 
        <textarea id='textarea-inst' style='--cols: 5'
          name='inst' data-render5='value'></textarea>

        <label for='textarea-keys'>取得する値(改行区切り)</label> 
        <textarea id='textarea-keys' style='--cols: 5'
          name='keys' data-render6='value' cols='5'></textarea>

        <label for='textarea-templ'>テンプレート</label> 
        <textarea id='textarea-templ' style='--cols: 5'
          name='templ' data-render7='value' cols='5'></textarea>

        <div class='margin'></div>
        <div class='margin'></div>
        <button type='submit' data-render9='class'
          data-render10='textContent'></button>
      </form>
    </template>


    <template id='template-runs'>
      <section class='row'>
        <button style='--font-size: 1rem'
          data-render1='data-guideid'  data-onclick='open-steps'>←</button>
        <div class='margin'></div>
      </section>
      <header class='block-col'>
        <div class='row'>
          <h1 data-render3='textContent'></h1>
          <div class='margin'></div>
        </div>
        <div style='--font-size: 0.8rem' data-render4='textContent'></div>

        <!-- <div class='col'>
          <div class='margin'></div>
          <select id='select-llm' class='button-select'></select> 
          <div class='margin'></div>
        </div> -->
      </header>
      <div class='bar'></div>

      <section id='item-runs' class='load-item-runs' data-render1='data-guideid'
        data-render2='data-stepid'>
      </section>
    </template>
    <template id='template-item-run'>
      <div class='block-col-shadow' data-render10='style'
        data-render1='data-guideid' data-render2='data-stepid'
        data-render9='data-active' data-onclick='open-runs'>
        <div class='row-start'>
          <div class='nowrap' style='--font-size: 0.8rem;'>(
            <span data-render6='textContent'></span>${ ' / '
           }<span data-render7='textContent'></span>
          )</div>

          <h1 style='--font-size: 0.8rem' data-render12='textContent'></h1>
        </div>
        <div class='bar'></div>

        <pre style='--font-size: 0.8rem' data-render13='textContent'></pre>

        <div class='margin'></div>

        <form class='col' data-onsubmit='run-with-llm' data-warn=''>
          <div class='merge'>
            <select class='button-color1 merge-left load-item-run-llm-optgroups'
              name='prefix_and_model'></select>
            <button class='button-color1 merge-right'
              style='--font-size: 1rem; border-left-width: 1px'
              type='submit' data-animation='true'>${ '>' }</button>
          </div>

          <div class='row'>
            <div class='margin'></div>

            <div class='baloon'>
              <div class='warn' style='--font-size: 0.8rem; --max-width: 40vw;' data-onclick='clear-warn'></div>
              <div class='nice' style='--font-size: 0.8rem; --max-width: 40vw;'></div>
            </div>

            <div class='margin'></div>
          </div>
        </form>
        <div class='bar'></div>

        <h1 style='--font-size: 0.8rem'>取得する値</h1>
        <div class='col load-item-run-inputs' data-type='input'></div>

        <div class='bar'></div>

        <h1 style='--font-size: 0.8rem'>生成されたテキスト</h1>
        <div class='col load-item-run-outputs' data-type='output'></div>

        <div class='margin'></div>
        <div class='margin'></div>
        <button class='button-color1' data-render1='data-guideid'
          data-render3='data-stepid' data-render8='textContent'
          data-render11='disabled' data-active='reset'
          data-onclick='open-runs'></button>
      </div>
    </template>
    <template id='template-item-run-llm-optgroup'>
      <optgroup data-render1='label' data-render2='innerHTML'>
      </optgroup>
    </template>
    <template id='template-item-run-input'>
      <div class='col'>
        <label data-render3='textContent' data-render4='for'></label> 
        <textarea style='--cols: 2'
          data-render1='data-guideid' data-render2='data-stepid'
          data-render3='name' data-render4='id' data-render5='value' data-onchange='update-run-input'
          data-onpaste='update-run-input' data-ondrop='update-run-input'
          placeholder='値を貼り付けてください' cols='2'></textarea>
      </div>
    </template>
    <template id='template-item-run-output'>
      <div class='col'>
        <!-- <textarea style='--cols: 5'
          data-render1='data-guideid' data-render2='data-stepid'
          data-render3='id' data-render4='value' data-onclick='copy-run-output'
          cols='5' readonly></textarea> -->
        <pre class='run-output' style='--cols: 5'
          data-render1='data-guideid' data-render2='data-stepid'
          data-render3='id' data-render4='innerHTML' data-onclick='copy-run-output'></pre>
      </div>
    </template>


    <iframe id='sandbox' src='sandbox.html' hidden></iframe>
    ${html_script}
  </body>
</html>`).toString() );
}, import.meta.filename);
