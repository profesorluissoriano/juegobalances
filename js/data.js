/* =====================================================================
   EDITA AQUÍ LOS CASOS PRÁCTICOS
   Cada cuenta es: [código PGC, nombre, importe, id del apartado correcto]
   · Balance: importes en positivo (cuentas correctoras, como la amortización acumulada, en negativo).
   · PyG: ingresos en positivo y gastos en negativo.
   Los ids de apartado están definidos en ESTRUCTURA (más abajo).
   ===================================================================== */
const CASOS = [
  { tipo:"balance", titulo:"Balance 1 · Empresa comercial",
    enunciado:"Clasifica las cuentas en el Balance abreviado. Al final, Activo = Patrimonio neto + Pasivo.",
    cuentas:[
      ["211","Construcciones",120000,"AII"], ["213","Maquinaria",60000,"AII"],
      ["281","Amortización acumulada del inmovilizado material",-30000,"AII"],
      ["206","Aplicaciones informáticas",8000,"AI"], ["300","Mercaderías",25000,"BI"],
      ["430","Clientes",35000,"BII"], ["572","Bancos c/c",20000,"BVI"], ["570","Caja, euros",2000,"BVI"],
      ["100","Capital social",100000,"PI"], ["112","Reserva legal",20000,"PII"],
      ["129","Resultado del ejercicio",15000,"PVI"], ["170","Deudas a largo plazo con entidades de crédito",45000,"CNII"],
      ["400","Proveedores",40000,"CIV"], ["4750","H. Pública, acreedora por IVA",6000,"CIV"],
      ["476","Organismos de la Seguridad Social, acreedores",4000,"CIV"], ["520","Deudas a corto plazo con entidades de crédito",10000,"CII"]
    ]},
  { tipo:"balance", titulo:"Balance 2 · Empresa industrial",
    enunciado:"Más cuentas y más apartados. Ojo con las subvenciones, los gastos anticipados y los resultados negativos.",
    cuentas:[
      ["210","Terrenos y bienes naturales",80000,"AII"], ["218","Elementos de transporte",30000,"AII"],
      ["281","Amortización acumulada del inmovilizado material",-12000,"AII"], ["202","Concesiones/Patentes",10000,"AI"],
      ["250","Inversiones financieras a largo plazo en instrumentos de patrimonio",5000,"AV"],
      ["300","Mercaderías",18000,"BI"], ["431","Clientes, efectos comerciales a cobrar",9000,"BII"],
      ["440","Deudores",3000,"BII"], ["472","H. Pública, IVA soportado",2000,"BII"],
      ["540","Inversiones financieras a corto plazo",4000,"BIV"], ["480","Gastos anticipados",1000,"BV"],
      ["572","Bancos c/c",14000,"BVI"], ["100","Capital social",60000,"PI"], ["113","Reservas voluntarias",12000,"PII"],
      ["121","Resultados negativos de ejercicios anteriores",-8000,"PIV"], ["129","Resultado del ejercicio",10000,"PVI"],
      ["130","Subvenciones oficiales de capital",6000,"A3"], ["170","Deudas a largo plazo con entidades de crédito",40000,"CNII"],
      ["400","Proveedores",22000,"CIV"], ["410","Acreedores por prestaciones de servicios",6000,"CIV"],
      ["465","Remuneraciones pendientes de pago",7000,"CIV"], ["520","Deudas a corto plazo con entidades de crédito",9000,"CII"]
    ]},
  { tipo:"pyg", titulo:"PyG 1 · Empresa comercial",
    enunciado:"Clasifica ingresos y gastos en la Cuenta de PyG abreviada. Los gastos van en negativo.",
    cuentas:[
      ["700","Ventas de mercaderías",300000,"E1"], ["705","Prestaciones de servicios",20000,"E1"],
      ["708","Devoluciones de ventas",-5000,"E1"], ["600","Compras de mercaderías",-140000,"E4"],
      ["609","Rappels por compras",3000,"E4"], ["610","Variación de existencias de mercaderías",6000,"E4"],
      ["640","Sueldos y salarios",-50000,"E6"], ["642","Seguridad Social a cargo de la empresa",-15000,"E6"],
      ["621","Arrendamientos y cánones",-12000,"E7"], ["628","Suministros",-4000,"E7"], ["627","Publicidad y propaganda",-3000,"E7"],
      ["681","Amortización del inmovilizado material",-10000,"E8"], ["762","Ingresos de créditos",2000,"E12"],
      ["662","Intereses de deudas",-4000,"E13"], ["630","Impuesto sobre beneficios",-22000,"E17"]
    ]},
  { tipo:"pyg", titulo:"PyG 2 · Empresa industrial",
    enunciado:"Reto final: subvenciones, existencias de productos terminados y pérdidas del inmovilizado.",
    cuentas:[
      ["701","Ventas de productos terminados",450000,"E1"], ["706","Descuentos sobre ventas por pronto pago",-6000,"E1"],
      ["711","Variación de existencias de productos terminados",8000,"E2"], ["601","Compras de materias primas",-180000,"E4"],
      ["612","Variación de existencias de materias primas",-5000,"E4"], ["640","Sueldos y salarios",-90000,"E6"],
      ["642","Seguridad Social a cargo de la empresa",-28000,"E6"], ["622","Reparaciones y conservación",-9000,"E7"],
      ["623","Servicios de profesionales independientes",-7000,"E7"], ["625","Primas de seguros",-2000,"E7"],
      ["681","Amortización del inmovilizado material",-25000,"E8"], ["746","Subvenciones de capital transferidas al resultado",4000,"E9"],
      ["671","Pérdidas procedentes del inmovilizado material",-3000,"E11"], ["762","Ingresos de créditos",1000,"E12"],
      ["662","Intereses de deudas",-6000,"E13"], ["630","Impuesto sobre beneficios",-25500,"E17"]
    ]}
];

/* Estructura de los estados. Z = apartado donde se arrastran cuentas; T = total calculado (suma de ids). */
const Z=(id,n)=>({id,n}), T=(id,n,s,sub)=>({id,n,s,sub});
const ESTRUCTURA = {
  balance:[
    {titulo:"ACTIVO", color:"#0891b2", filas:[
      Z("AI","I. Inmovilizado intangible"), Z("AII","II. Inmovilizado material"), Z("AV","V. Inversiones financieras a l/p"),
      T("A","A) ACTIVO NO CORRIENTE",["AI","AII","AV"],1),
      Z("BI","I. Existencias"), Z("BII","II. Deudores comerciales y otras cuentas a cobrar"),
      Z("BIV","IV. Inversiones financieras a c/p"), Z("BV","V. Periodificaciones a c/p"), Z("BVI","VI. Efectivo y otros activos líquidos"),
      T("B","B) ACTIVO CORRIENTE",["BI","BII","BIV","BV","BVI"],1),
      T("TA","TOTAL ACTIVO (A+B)",["A","B"])]},
    {titulo:"PATRIMONIO NETO Y PASIVO", color:"#c026d3", filas:[
      Z("PI","I. Capital"), Z("PII","II. Reservas"), Z("PIV","IV. Resultados de ejercicios anteriores"), Z("PVI","VI. Resultado del ejercicio"),
      T("A1","A-1) Fondos propios",["PI","PII","PIV","PVI"],1), Z("A3","A-3) Subvenciones, donaciones y legados"),
      T("PN","A) PATRIMONIO NETO",["A1","A3"],1),
      Z("CNII","II. Deudas a largo plazo"), T("PNC","B) PASIVO NO CORRIENTE",["CNII"],1),
      Z("CII","II. Deudas a corto plazo"), Z("CIV","IV. Acreedores comerciales y otras cuentas a pagar"),
      T("PC","C) PASIVO CORRIENTE",["CII","CIV"],1),
      T("TPP","TOTAL PN Y PASIVO (A+B+C)",["PN","PNC","PC"])]}
  ],
  pyg:[
    {titulo:"CUENTA DE PÉRDIDAS Y GANANCIAS ABREVIADA", color:"#ea580c", filas:[
      Z("E1","1. Importe neto de la cifra de negocios"), Z("E2","2. Variación de existencias de productos terminados y en curso"),
      Z("E4","4. Aprovisionamientos"), Z("E5","5. Otros ingresos de explotación"), Z("E6","6. Gastos de personal"),
      Z("E7","7. Otros gastos de explotación"), Z("E8","8. Amortización del inmovilizado"),
      Z("E9","9. Imputación de subvenciones de inmovilizado no financiero y otras"),
      Z("E11","11. Deterioro y resultado por enajenaciones del inmovilizado"),
      T("A","A) RESULTADO DE EXPLOTACIÓN",["E1","E2","E4","E5","E6","E7","E8","E9","E11"],1),
      Z("E12","12. Ingresos financieros"), Z("E13","13. Gastos financieros"),
      T("B","B) RESULTADO FINANCIERO",["E12","E13"],1),
      T("C","C) RESULTADO ANTES DE IMPUESTOS (A+B)",["A","B"],1),
      Z("E17","17. Impuestos sobre beneficios"),
      T("D","D) RESULTADO DEL EJERCICIO (C+17)",["C","E17"])]}
  ]
};
