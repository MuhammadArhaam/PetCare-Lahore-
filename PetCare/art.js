const paw = (x = 0, y = 0, s = 1, c = 'currentColor') =>
  /* HTML */ `<g transform="translate(${x} ${y}) scale(${s})" fill="${c}"
    ><ellipse cx="9" cy="13" rx="4.5" ry="6" transform="rotate(-25 9 13)" /><ellipse
      cx="19"
      cy="7"
      rx="4.5"
      ry="6" /><ellipse cx="30" cy="8" rx="4.5" ry="6" transform="rotate(12 30 8)" /><ellipse
      cx="39"
      cy="16"
      rx="4.5"
      ry="6"
      transform="rotate(28 39 16)" /><path
      d="M10 32c-1-5 5-9 9-15 4-5 9-4 13 2 4 5 10 9 8 15-2 6-9 6-15 3-6 3-14 2-15-5z"
  /></g>`;
const dog = () =>
  /* HTML */ `<g stroke="#1B2340" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round">
    <path fill="#E99B43" d="M148 177q40-4 38-34 19 14 7 37-10 20-44 17z" />
    <path
      fill="#F3B653"
      d="M54 132q-18 26-14 63l-8 29q-3 14 13 15h36l18-11 19 11h33q16-1 12-15l-10-30q2-36-22-62z"
    />
    <path fill="#FFE0A0" d="M81 145q-15 22-13 53l6 24h48l7-25q0-31-17-53z" stroke="none" />
    <path fill="none" d="M66 186l-3 36m65-36 4 36M45 232v-7m10 8v-7m89 7v-8m10 7v-7" />
    <path fill="#EAA04A" d="M48 42Q22 31 16 57L8 94q-3 22 16 26 19 3 33-23l13-38z" />
    <path fill="#EAA04A" d="M133 41q26-14 37 11l13 37q6 24-13 29-20 4-35-21l-13-41z" />
    <path fill="#F7C36A" d="M41 72q0-46 53-48 54-1 58 47l-2 35q-4 41-55 44-50-1-55-39z" />
    <path
      fill="#FFE3A4"
      d="M53 106q6-17 23-16 15 0 20 13 8-14 22-12 21 2 24 18-1 32-46 35-38-2-43-27z"
      stroke="none"
    />
    <path fill="#F7C36A" d="M75 26q4-15 16-17l-2 13q13-11 22-7l-8 11" />
    <ellipse fill="#1B2340" cx="68" cy="79" rx="5" ry="7" stroke="none" /><ellipse
      fill="#1B2340"
      cx="121"
      cy="79"
      rx="5"
      ry="7"
      stroke="none"
    />
    <path fill="none" d="M59 67q7-5 14-2m41 0q8-4 15 2" />
    <path fill="#1B2340" d="M85 99q10-6 21 0 2 6-10 12-12-6-11-12z" />
    <path fill="#FF8491" d="M84 116q12 8 25-1-1 21-13 22-11-1-12-21z" />
    <path fill="none" d="M96 111v5m-20-3q8 10 20 3 11 7 22-4m-22 17v-5" />
    <path fill="#1FB5A8" d="M48 137q44 20 95-1l-3 14q-46 21-89 0z" /><circle
      cx="96"
      cy="154"
      r="8"
      fill="#FFD166"
    />
    <g fill="#F2A153" stroke="none"
      ><ellipse cx="57" cy="102" rx="6" ry="3" /><ellipse cx="133" cy="102" rx="6" ry="3"
    /></g>
  </g>`;
const cat = () =>
  /* HTML */ `<g stroke="#1B2340" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round">
    <path fill="#F2A353" d="M135 195q44 7 42-29-2-14-12-15 4 19-8 25-10 4-23-3z" />
    <path
      fill="#F6B65E"
      d="M57 131q-18 24-17 59l-5 31q-2 14 13 16h32l16-8 16 8h30q16 0 13-15l-8-31q0-39-19-60z"
    />
    <path fill="#FFE5B0" d="M79 144q-14 26-11 56l7 22h43l7-25q1-30-18-53z" stroke="none" />
    <path fill="none" d="M64 185l-3 37m65-37 5 37m-85 11v-7m10 8v-8m79 8v-8m10 7v-7" />
    <path
      fill="#F6B65E"
      d="M39 64l3-48q0-7 7-3l34 25q14-4 28 0l32-25q7-5 8 3l3 50q11 14 9 35-3 43-66 48-59-2-68-39-5-26 10-46z"
    />
    <path fill="#F18E87" d="M49 27l3 32 21-17zm94 0-24 15 22 17z" stroke-width="3" />
    <path fill="#E89748" d="M84 39l7 22 6-21 7 21 8-22" stroke="none" />
    <path
      fill="#FFE5B0"
      d="M44 110q8-19 29-17 15 1 24 14 11-14 26-14 21-1 30 17-8 32-56 34-46-1-53-34z"
      stroke="none"
    />
    <ellipse cx="67" cy="81" rx="5" ry="7" fill="#1B2340" stroke="none" /><ellipse
      cx="125"
      cy="81"
      rx="5"
      ry="7"
      fill="#1B2340"
      stroke="none"
    />
    <path fill="none" d="M57 69q8-5 15-2m46 0q8-3 15 2" />
    <path fill="#F28C8F" d="M89 101q8-5 16 0l-8 8z" />
    <path
      fill="none"
      d="M97 109v5m-15-1q7 9 15 1 8 8 16-1M47 105l-22-5m23 13-23 3m121-11 22-5m-22 13 23 3"
    />
    <path fill="#FF7A59" d="M49 137q45 19 94 0l-3 13q-45 18-88 0z" /><circle
      cx="97"
      cy="155"
      r="7"
      fill="#FFD166"
    />
  </g>`;
const scene = (type = 'play') => {
  let content = '';
  if (type === 'sleep')
    return /* HTML */ `<svg
      viewBox="0 0 400 260"
      role="img"
      aria-label="A curled-up cartoon cat sleeping on a pink cushion"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect x="2" y="2" width="396" height="256" rx="25" fill="#D8D4F5" />
      ${paw(29, 25, 0.7, '#FFFFFF80')}${paw(337, 40, 0.6, '#FFFFFF80')}
      <g stroke="#1B2340" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">
        <path d="M54 206q5-25 36-31 105-21 216 0 30 7 38 31l-7 20q-136 22-274 0z" fill="#FFAFCC" />
        <path d="M55 206q143 25 288 0" fill="none" />
        <path d="M137 178q-4-55 43-79 59-28 111 12 38 33 22 72-14 31-81 29l-77-8z" fill="#F6B65E" />
        <path d="M271 148q39 26 5 49-28 18-87 0l-8-13q43 13 66 0 21-12 4-26" fill="#E99B43" />
        <path
          d="M76 147l5-40 31 20q14-4 27 1l31-19 1 39q14 16 6 34-12 26-53 29-47-2-55-30-5-19 7-34z"
          fill="#F6B65E"
        />
        <path d="M87 116l3 24 17-12zm74 1-20 12 19 13z" fill="#F18E87" stroke-width="3" />
        <path d="M87 171q11 12 23 0m27 0q11 12 23 0" fill="none" />
        <path d="M115 183q8-5 15 0l-7 7z" fill="#F18E87" />
        <path
          d="M123 190v4m-12-1q6 7 12 1 7 6 13-1m-60-11-15-4m109 4 15-4"
          fill="none"
          stroke-width="3"
        />
        <path d="M259 53h18l-18 18h18m13-36h24l-24 24h24" fill="none" />
      </g>
    </svg>`;
  if (type === 'hero')
    return /* HTML */ `<svg
      viewBox="0 0 600 450"
      role="img"
      aria-label="Happy cartoon dog and cat together in a sunny pet playroom"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <clipPath id="heroClip"><rect x="2" y="2" width="596" height="446" rx="40" /></clipPath>
      </defs>
      <g clip-path="url(#heroClip)">
        <rect width="600" height="450" fill="#85DCD0" />
        <path d="M0 310q150-22 300 0t300-2v142H0z" fill="#FFE0A1" />
        <path d="M0 312q155-24 300 0t300-2" fill="none" stroke="#1B2340" stroke-width="4" />
        <g stroke="#1B2340" stroke-width="4" stroke-linejoin="round">
          <path d="M42 192V91a58 58 0 0 1 116 0v101z" fill="#FFF8EC" />
          <path d="M53 180V91a47 47 0 0 1 94 0v89z" fill="#BEEEF0" />
          <circle cx="117" cy="78" r="15" fill="#FFD166" />
          <path d="M53 145q23-29 45-8 24-29 49-6v49H53z" fill="#5EBB94" />
          <path d="M100 46v134M53 111h94" fill="none" />
          <path d="M478 66q12-14 23 0 13-10 22 3" fill="none" stroke-linecap="round" />
          <path d="M501 199q-8-29 6-46 17 13 14 45" fill="#6BBF92" />
          <path d="M510 197q11-37 35-40 6 23-26 43" fill="#45B18B" />
          <path d="M504 200q-29-10-32-32 22-2 40 31" fill="#92CD81" />
          <path d="M493 199h42l-6 34q-15 8-30 0z" fill="#FF9B83" />
        </g>
        <path
          d="M20 362q130-25 230 0t330-2M10 410q143-24 286 0t302-6"
          fill="none"
          stroke="#E6B974"
          stroke-width="3"
        />
        <ellipse cx="305" cy="397" rx="220" ry="28" fill="#EFBC76" />
        <g transform="translate(113 64) scale(1.42)">${dog()}</g>
        <g transform="translate(333 147) scale(1.06)">${cat()}</g>
        <g stroke="#1B2340" stroke-width="4" stroke-linejoin="round">
          <circle cx="81" cy="366" r="24" fill="#FF7A59" />
          <path d="M60 354q24 5 39 27M70 344q-2 19-12 29" fill="none" />
          <path
            d="M527 340q8-13 18-4l8 8 10-4q12-4 16 7 3 11-10 16l-13 3-12 12q-10 9-18 0-8-9 1-18l5-7z"
            fill="#FFAFCC"
          />
        </g>
        ${paw(187, 28, 0.65, '#48BBAE')}${paw(533, 91, 0.55, '#48BBAE')}
        <g fill="#FFD166" stroke="#1B2340" stroke-width="3">
          <path d="M211 77l4 10 11 3-11 4-4 10-4-10-10-4 10-3z" />
          <path d="M453 85l3 8 9 3-9 3-3 9-3-9-9-3 9-3z" />
        </g>
      </g>
      <rect
        x="2"
        y="2"
        width="596"
        height="446"
        rx="40"
        fill="none"
        stroke="#1B2340"
        stroke-width="4"
      />
    </svg>`;
  const bg =
    {
      play: '#BCE9DD',
      bath: '#BDEAF2',
      training: '#FFE3A2',
      feeding: '#FFD4DC',
      food: '#FFE3A2',
      photo: '#FFD4DC',
      vet: '#D4E9BA',
      sleep: '#D8D4F5',
      wave: '#BCE9DD',
    }[type] || '#BCE9DD';
  const props =
    {
      play: /* HTML */ `<circle cx="285" cy="206" r="29" fill="#FF7A59" /><path
          d="M263 187q26 8 43 39m-28-47q-1 20-20 37"
          fill="none"
        />`,
      bath: /* HTML */ `<path
          d="M78 161h246l-15 51q-8 20-28 20H120q-24 0-31-20z"
          fill="#FFAFCC"
        /><path d="M72 160q-4-13 8-16h244q15 3 10 16z" fill="#FFF8EC" /><g fill="#FFF8EC"
          ><circle cx="106" cy="137" r="14" /><circle cx="133" cy="130" r="19" /><circle
            cx="162"
            cy="140"
            r="12" /><circle cx="282" cy="138" r="15" /><circle cx="300" cy="126" r="10"
        /></g>`,
      training: /* HTML */ `<path d="M269 208l14-59 15 59z" fill="#FF7A59" /><path
          d="M275 187h17l3 12h-23z"
          fill="#FFF8EC"
        /><path d="M260 210h48v9h-48z" fill="#FF7A59" />`,
      feeding: /* HTML */ `<path d="M246 191h77l12 30q-42 14-99 0z" fill="#1FB5A8" /><ellipse
          cx="285"
          cy="191"
          rx="39"
          ry="9"
          fill="#E8A653"
        /><g fill="#965F37" stroke="none"
          ><circle cx="270" cy="189" r="3" /><circle cx="284" cy="193" r="3" /><circle
            cx="298"
            cy="188"
            r="3"
        /></g>`,
      vet: /* HTML */ `<path
          d="M267 157q-10-20-16-5v26q0 27 22 27t22-27v-26q-8-15-16 5"
          fill="none"
        /><circle cx="298" cy="210" r="10" fill="#FF7A59" /><path
          d="M273 204q4 25 25 7"
          fill="none"
        />`,
      sleep: /* HTML */ `<path
          d="M69 197q14-23 45-23h158q39 0 55 23l-10 30H80z"
          fill="#FFAFCC"
        /><path d="M69 198q116 31 258 0" fill="none" /><g fill="none" stroke="#1B2340"
          ><path d="M270 55h18l-18 18h18m13-39h24l-24 24h24"
        /></g>`,
      photo: /* HTML */ `<rect x="247" y="157" width="79" height="53" rx="10" fill="#FF7A59" /><path
          d="M259 157l7-11h25l8 11"
          fill="#FF7A59"
        /><circle cx="287" cy="184" r="17" fill="#BDEAF2" /><circle
          cx="287"
          cy="184"
          r="8"
          fill="#1FB5A8"
        />`,
      food: /* HTML */ `<path d="M256 141h49l-5 17 15 57q-27 12-65 0l10-57z" fill="#1FB5A8" /><path
          d="M258 151h45"
          fill="none"
        /><rect x="262" y="171" width="40" height="29" rx="7" fill="#FFF8EC" /><path
          d="M272 187q5-9 10-2 6-7 11 2-6 9-11 10-7-3-10-10z"
          fill="#FF7A59"
          stroke-width="2.5"
        />`,
      wave: /* HTML */ `<g fill="#F3B653"
          ><path
            d="M106 161q-20-12-26-35-13 5-20-7-5-9 2-14-3-14 8-17 9-5 14 7 9-7 16 4 5 11-3 20l25 28z" /><path
            d="M71 100l3 8m10-11 3 8"
            fill="none"
            stroke-width="3" /><path
            d="M268 158q13-14 13-31 0-13 12-14 12 0 13 12 0 25-28 45z"
            fill="#F6B65E" /></g
        ><path d="M49 99l-9-8m18-5-5-13m254 38 9-8" fill="none" />`,
    }[type] || '';
  const isCat = type === 'feeding' || type === 'food';
  return /* HTML */ `<svg
    viewBox="0 0 400 260"
    role="img"
    aria-label="${{ play: 'Dog playing with a ball', bath: 'Dog enjoying bath time', training: 'Dog training with a cone', feeding: 'Cat beside a food bowl', food: 'Cat beside a monthly food bag', photo: 'Dog beside a camera', vet: 'Dog with a stethoscope', sleep: 'Sleeping cat in a cozy bed', wave: 'Dog and cat waving hello' }[type]}"
    xmlns="http://www.w3.org/2000/svg"
  >
    <rect x="2" y="2" width="396" height="256" rx="25" fill="${bg}" />
    <path d="M4 204q90-14 194 0t198 0v30q0 23-23 23H27q-23 0-23-23z" fill="#FFF8EC" opacity=".58" />
    ${paw(29, 25, 0.7, '#FFFFFF80')}${paw(337, 40, 0.6, '#FFFFFF80')}
    <ellipse cx="195" cy="226" rx="119" ry="13" fill="#1B2340" opacity=".12" />
    <g
      transform="translate(${type === 'wave' ? 65 : 105} ${type === 'sleep' ? 48 : 21}) scale(${type === 'sleep' ? 0.72 : 0.86})"
    >
      ${isCat ? cat() : dog()}
    </g>
    ${type === 'wave' ? /* HTML */ `<g transform="translate(213 76) scale(.62)">${cat()}</g>` : ''}
    <g stroke="#1B2340" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">${props}</g>
  </svg>`;
};
