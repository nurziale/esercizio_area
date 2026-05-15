

	function  areaQuadrato( a ){
		return a*a;
	}

	function areaRettangolo( a, b ){
		return a*b;
	}

	function areaCerchio( r ){
		return r*r*3.14;
	}
 
	module.exports={
		areaRettangolo:areaRettangolo,
		areaQuadrato:areaQuadrato,
		areaCerchio:areaCerchio
	};
