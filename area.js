
let func=require("./figure.js");

let args=process.argv.slice(2);


	if(!(args.length===3 || args.length===2)){
			console.log("Operazione inesistente");
			console.log("Esempi: <quadrato> <lato>");
			console.log("Esempi: <rettangolo> <lato1> <lato2>");
			console.log("Esempi: <cerchio> <raggio>");
			process.exit(1);
		}


let operazione=args[0];
let risultato="Il risultato è: " ;

	if(operazione==="quadrato"){
		risultato=risultato + func.areaQuadrato(args[1]);
	}else if(operazione==="rettangolo"){
		risultato=risultato +func.areaRettangolo( args[1],args[2]);
	}else if(operazione === "cerchio"){
		risultato= risultato + func.areaCerchio(args[1]);
	}else{risultato="Operazione non disponibile";}

console.log(risultato);
process.exit(1);
