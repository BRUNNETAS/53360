// Generated from SecurityDSL.g4 by ANTLR 4.9.3
// jshint ignore: start
import antlr4 from 'antlr4';
import SecurityDSLListener from './SecurityDSLListener.js';
import SecurityDSLVisitor from './SecurityDSLVisitor.js';


const serializedATN = ["\u0003\u608b\ua72a\u8133\ub9ed\u417c\u3be7\u7786",
    "\u5964\u0003\u0013&\u0004\u0002\t\u0002\u0004\u0003\t\u0003\u0004\u0004",
    "\t\u0004\u0004\u0005\t\u0005\u0003\u0002\u0006\u0002\f\n\u0002\r\u0002",
    "\u000e\u0002\r\u0003\u0002\u0003\u0002\u0003\u0003\u0003\u0003\u0003",
    "\u0003\u0003\u0003\u0003\u0003\u0003\u0003\u0003\u0003\u0003\u0003\u0003",
    "\u0003\u0003\u0004\u0003\u0004\u0003\u0004\u0003\u0004\u0003\u0004\u0003",
    "\u0004\u0003\u0004\u0005\u0004\"\n\u0004\u0003\u0005\u0003\u0005\u0003",
    "\u0005\u0002\u0002\u0006\u0002\u0004\u0006\b\u0002\u0003\u0003\u0002",
    "\n\f\u0002$\u0002\u000b\u0003\u0002\u0002\u0002\u0004\u0011\u0003\u0002",
    "\u0002\u0002\u0006!\u0003\u0002\u0002\u0002\b#\u0003\u0002\u0002\u0002",
    "\n\f\u0005\u0004\u0003\u0002\u000b\n\u0003\u0002\u0002\u0002\f\r\u0003",
    "\u0002\u0002\u0002\r\u000b\u0003\u0002\u0002\u0002\r\u000e\u0003\u0002",
    "\u0002\u0002\u000e\u000f\u0003\u0002\u0002\u0002\u000f\u0010\u0007\u0002",
    "\u0002\u0003\u0010\u0003\u0003\u0002\u0002\u0002\u0011\u0012\u0007\u0003",
    "\u0002\u0002\u0012\u0013\u0007\u0011\u0002\u0002\u0013\u0014\u0007\u000f",
    "\u0002\u0002\u0014\u0015\u0007\u0004\u0002\u0002\u0015\u0016\u0005\u0006",
    "\u0004\u0002\u0016\u0017\u0007\u0005\u0002\u0002\u0017\u0018\u0005\b",
    "\u0005\u0002\u0018\u0019\u0007\u0010\u0002\u0002\u0019\u0005\u0003\u0002",
    "\u0002\u0002\u001a\"\u0007\u0006\u0002\u0002\u001b\u001c\u0007\u0007",
    "\u0002\u0002\u001c\u001d\u0007\u000e\u0002\u0002\u001d\"\u0007\u0012",
    "\u0002\u0002\u001e\u001f\u0007\b\u0002\u0002\u001f \u0007\r\u0002\u0002",
    " \"\u0007\t\u0002\u0002!\u001a\u0003\u0002\u0002\u0002!\u001b\u0003",
    "\u0002\u0002\u0002!\u001e\u0003\u0002\u0002\u0002\"\u0007\u0003\u0002",
    "\u0002\u0002#$\t\u0002\u0002\u0002$\t\u0003\u0002\u0002\u0002\u0004",
    "\r!"].join("");


const atn = new antlr4.atn.ATNDeserializer().deserialize(serializedATN);

const decisionsToDFA = atn.decisionToState.map( (ds, index) => new antlr4.dfa.DFA(ds, index) );

const sharedContextCache = new antlr4.PredictionContextCache();

export default class SecurityDSLParser extends antlr4.Parser {

    static grammarFileName = "SecurityDSL.g4";
    static literalNames = [ null, "'regla'", "'cuando'", "'entonces'", "'intentoAccesoFueraHorario'", 
                            "'intentosFallidos'", "'accesoARecursosSensibles'", 
                            "'noEsAdministrador'", "'agregarUsuarioAListaNegra'", 
                            "'agregarIPAListaNegra'", "'activarMonitoreoDetallado'", 
                            "'y'", "'>'", "'{'", "'}'" ];
    static symbolicNames = [ null, "REGLA", "CUANDO", "ENTONCES", "INTENTO_FUERA_HORARIO", 
                             "INTENTOS_FALLIDOS", "ACCESO_SENSIBLE", "NO_ADMIN", 
                             "AGREGAR_USUARIO", "AGREGAR_IP", "ACTIVAR_MONITOREO", 
                             "Y", "MAYOR", "LLAVE_ABRE", "LLAVE_CIERRA", 
                             "IDENTIFICADOR", "DIGITO", "WS" ];
    static ruleNames = [ "dsl", "regla", "condicion", "comando" ];

    constructor(input) {
        super(input);
        this._interp = new antlr4.atn.ParserATNSimulator(this, atn, decisionsToDFA, sharedContextCache);
        this.ruleNames = SecurityDSLParser.ruleNames;
        this.literalNames = SecurityDSLParser.literalNames;
        this.symbolicNames = SecurityDSLParser.symbolicNames;
    }

    get atn() {
        return atn;
    }



	dsl() {
	    let localctx = new DslContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 0, SecurityDSLParser.RULE_dsl);
	    var _la = 0; // Token type
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 9; 
	        this._errHandler.sync(this);
	        _la = this._input.LA(1);
	        do {
	            this.state = 8;
	            this.regla();
	            this.state = 11; 
	            this._errHandler.sync(this);
	            _la = this._input.LA(1);
	        } while(_la===SecurityDSLParser.REGLA);
	        this.state = 13;
	        this.match(SecurityDSLParser.EOF);
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	regla() {
	    let localctx = new ReglaContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 2, SecurityDSLParser.RULE_regla);
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 15;
	        this.match(SecurityDSLParser.REGLA);
	        this.state = 16;
	        this.match(SecurityDSLParser.IDENTIFICADOR);
	        this.state = 17;
	        this.match(SecurityDSLParser.LLAVE_ABRE);
	        this.state = 18;
	        this.match(SecurityDSLParser.CUANDO);
	        this.state = 19;
	        this.condicion();
	        this.state = 20;
	        this.match(SecurityDSLParser.ENTONCES);
	        this.state = 21;
	        this.comando();
	        this.state = 22;
	        this.match(SecurityDSLParser.LLAVE_CIERRA);
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	condicion() {
	    let localctx = new CondicionContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 4, SecurityDSLParser.RULE_condicion);
	    try {
	        this.state = 31;
	        this._errHandler.sync(this);
	        switch(this._input.LA(1)) {
	        case SecurityDSLParser.INTENTO_FUERA_HORARIO:
	            this.enterOuterAlt(localctx, 1);
	            this.state = 24;
	            this.match(SecurityDSLParser.INTENTO_FUERA_HORARIO);
	            break;
	        case SecurityDSLParser.INTENTOS_FALLIDOS:
	            this.enterOuterAlt(localctx, 2);
	            this.state = 25;
	            this.match(SecurityDSLParser.INTENTOS_FALLIDOS);
	            this.state = 26;
	            this.match(SecurityDSLParser.MAYOR);
	            this.state = 27;
	            this.match(SecurityDSLParser.DIGITO);
	            break;
	        case SecurityDSLParser.ACCESO_SENSIBLE:
	            this.enterOuterAlt(localctx, 3);
	            this.state = 28;
	            this.match(SecurityDSLParser.ACCESO_SENSIBLE);
	            this.state = 29;
	            this.match(SecurityDSLParser.Y);
	            this.state = 30;
	            this.match(SecurityDSLParser.NO_ADMIN);
	            break;
	        default:
	            throw new antlr4.error.NoViableAltException(this);
	        }
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	comando() {
	    let localctx = new ComandoContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 6, SecurityDSLParser.RULE_comando);
	    var _la = 0; // Token type
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 33;
	        _la = this._input.LA(1);
	        if(!((((_la) & ~0x1f) == 0 && ((1 << _la) & ((1 << SecurityDSLParser.AGREGAR_USUARIO) | (1 << SecurityDSLParser.AGREGAR_IP) | (1 << SecurityDSLParser.ACTIVAR_MONITOREO))) !== 0))) {
	        this._errHandler.recoverInline(this);
	        }
	        else {
	        	this._errHandler.reportMatch(this);
	            this.consume();
	        }
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}


}

SecurityDSLParser.EOF = antlr4.Token.EOF;
SecurityDSLParser.REGLA = 1;
SecurityDSLParser.CUANDO = 2;
SecurityDSLParser.ENTONCES = 3;
SecurityDSLParser.INTENTO_FUERA_HORARIO = 4;
SecurityDSLParser.INTENTOS_FALLIDOS = 5;
SecurityDSLParser.ACCESO_SENSIBLE = 6;
SecurityDSLParser.NO_ADMIN = 7;
SecurityDSLParser.AGREGAR_USUARIO = 8;
SecurityDSLParser.AGREGAR_IP = 9;
SecurityDSLParser.ACTIVAR_MONITOREO = 10;
SecurityDSLParser.Y = 11;
SecurityDSLParser.MAYOR = 12;
SecurityDSLParser.LLAVE_ABRE = 13;
SecurityDSLParser.LLAVE_CIERRA = 14;
SecurityDSLParser.IDENTIFICADOR = 15;
SecurityDSLParser.DIGITO = 16;
SecurityDSLParser.WS = 17;

SecurityDSLParser.RULE_dsl = 0;
SecurityDSLParser.RULE_regla = 1;
SecurityDSLParser.RULE_condicion = 2;
SecurityDSLParser.RULE_comando = 3;

class DslContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = SecurityDSLParser.RULE_dsl;
    }

	EOF() {
	    return this.getToken(SecurityDSLParser.EOF, 0);
	};

	regla = function(i) {
	    if(i===undefined) {
	        i = null;
	    }
	    if(i===null) {
	        return this.getTypedRuleContexts(ReglaContext);
	    } else {
	        return this.getTypedRuleContext(ReglaContext,i);
	    }
	};

	enterRule(listener) {
	    if(listener instanceof SecurityDSLListener ) {
	        listener.enterDsl(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof SecurityDSLListener ) {
	        listener.exitDsl(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof SecurityDSLVisitor ) {
	        return visitor.visitDsl(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class ReglaContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = SecurityDSLParser.RULE_regla;
    }

	REGLA() {
	    return this.getToken(SecurityDSLParser.REGLA, 0);
	};

	IDENTIFICADOR() {
	    return this.getToken(SecurityDSLParser.IDENTIFICADOR, 0);
	};

	LLAVE_ABRE() {
	    return this.getToken(SecurityDSLParser.LLAVE_ABRE, 0);
	};

	CUANDO() {
	    return this.getToken(SecurityDSLParser.CUANDO, 0);
	};

	condicion() {
	    return this.getTypedRuleContext(CondicionContext,0);
	};

	ENTONCES() {
	    return this.getToken(SecurityDSLParser.ENTONCES, 0);
	};

	comando() {
	    return this.getTypedRuleContext(ComandoContext,0);
	};

	LLAVE_CIERRA() {
	    return this.getToken(SecurityDSLParser.LLAVE_CIERRA, 0);
	};

	enterRule(listener) {
	    if(listener instanceof SecurityDSLListener ) {
	        listener.enterRegla(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof SecurityDSLListener ) {
	        listener.exitRegla(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof SecurityDSLVisitor ) {
	        return visitor.visitRegla(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class CondicionContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = SecurityDSLParser.RULE_condicion;
    }

	INTENTO_FUERA_HORARIO() {
	    return this.getToken(SecurityDSLParser.INTENTO_FUERA_HORARIO, 0);
	};

	INTENTOS_FALLIDOS() {
	    return this.getToken(SecurityDSLParser.INTENTOS_FALLIDOS, 0);
	};

	MAYOR() {
	    return this.getToken(SecurityDSLParser.MAYOR, 0);
	};

	DIGITO() {
	    return this.getToken(SecurityDSLParser.DIGITO, 0);
	};

	ACCESO_SENSIBLE() {
	    return this.getToken(SecurityDSLParser.ACCESO_SENSIBLE, 0);
	};

	Y() {
	    return this.getToken(SecurityDSLParser.Y, 0);
	};

	NO_ADMIN() {
	    return this.getToken(SecurityDSLParser.NO_ADMIN, 0);
	};

	enterRule(listener) {
	    if(listener instanceof SecurityDSLListener ) {
	        listener.enterCondicion(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof SecurityDSLListener ) {
	        listener.exitCondicion(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof SecurityDSLVisitor ) {
	        return visitor.visitCondicion(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class ComandoContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = SecurityDSLParser.RULE_comando;
    }

	AGREGAR_USUARIO() {
	    return this.getToken(SecurityDSLParser.AGREGAR_USUARIO, 0);
	};

	AGREGAR_IP() {
	    return this.getToken(SecurityDSLParser.AGREGAR_IP, 0);
	};

	ACTIVAR_MONITOREO() {
	    return this.getToken(SecurityDSLParser.ACTIVAR_MONITOREO, 0);
	};

	enterRule(listener) {
	    if(listener instanceof SecurityDSLListener ) {
	        listener.enterComando(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof SecurityDSLListener ) {
	        listener.exitComando(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof SecurityDSLVisitor ) {
	        return visitor.visitComando(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}




SecurityDSLParser.DslContext = DslContext; 
SecurityDSLParser.ReglaContext = ReglaContext; 
SecurityDSLParser.CondicionContext = CondicionContext; 
SecurityDSLParser.ComandoContext = ComandoContext; 
