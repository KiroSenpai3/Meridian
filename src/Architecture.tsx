// Traced from the brand reference image and drawn as vectors.
export default function Architecture() {
  return (
    <svg className="arch" viewBox="790 170 746 854" preserveAspectRatio="xMidYMax slice" role="img" aria-label="Concrete building with a sage arch and fine architectural grid lines">
      <defs>
        <filter id="grain" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency=".75" numOctaves="3" result="n" />
          <feColorMatrix type="saturate" values="0" />
          <feComponentTransfer><feFuncA type="table" tableValues="0 .22" /></feComponentTransfer>
          <feComposite in2="SourceGraphic" operator="in" />
          <feBlend in2="SourceGraphic" mode="multiply" />
        </filter>
      </defs>
      <path d="M975 884V720C975 520 1120 356 1300 356C1355 356 1405 372 1445 397L1134 640V916Z" fill="#C8E5D8" />
      <g filter="url(#grain)">
        <path d="M1038 704L1536 324V720L1134 915L1038 890Z" fill="#cbc7bd" />
        <path d="M1134 718L1536 437V610L1283 758Z" fill="#8d877c" />
        <path d="M1134 718L1283 758V950L1134 915Z" fill="#aaa498" />
        <path d="M1283 758L1536 610V870L1283 950Z" fill="#26343b" />
        <path d="M1355 785L1497 700V862L1355 920Z" fill="#53626a" />
        <path d="M814 838L1283 950V1024H814Z" fill="#aba599" />
        <path d="M565 1024L814 838V1024Z" fill="#cfcbc1" />
        <path d="M1155 1024L1536 854V1024Z" fill="#d6d2c8" />
      </g>
      <path d="M1297 763V945M1355 737V920M1497 633V862" stroke="#111d24" strokeWidth="6" />
      <path d="M1038 790L1134 718M1038 704L1536 324M1134 718L1536 437M814 902L1283 1012M970 876V1024M1196 733V929M1155 1024L1536 854" stroke="#f1eee6" strokeWidth="1.5" opacity=".8" fill="none" />
      <g stroke="#172D3B" strokeWidth="1" fill="none" opacity=".65">
        <path d="M1133 170V915M560 759H1134M975 1024V720C975 420 1250 180 1536 177" vectorEffect="non-scaling-stroke" />
      </g>
    </svg>
  )
}
