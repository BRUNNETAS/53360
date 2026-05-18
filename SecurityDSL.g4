grammar SecurityDSL;

// Parser rules
dsl : regla+ EOF ;

regla
    : REGLA IDENTIFICADOR LLAVE_ABRE
      CUANDO condicion
      ENTONCES comando
      LLAVE_CIERRA
    ;

condicion
    : INTENTO_FUERA_HORARIO
    | INTENTOS_FALLIDOS MAYOR DIGITO
    | ACCESO_SENSIBLE Y NO_ADMIN
    ;

comando
    : AGREGAR_USUARIO
    | AGREGAR_IP
    | ACTIVAR_MONITOREO
    ;

// Tokens
REGLA : 'regla';
CUANDO : 'cuando';
ENTONCES : 'entonces';

INTENTO_FUERA_HORARIO : 'intentoAccesoFueraHorario';
INTENTOS_FALLIDOS : 'intentosFallidos';
ACCESO_SENSIBLE : 'accesoARecursosSensibles';
NO_ADMIN : 'noEsAdministrador';

AGREGAR_USUARIO : 'agregarUsuarioAListaNegra';
AGREGAR_IP : 'agregarIPAListaNegra';
ACTIVAR_MONITOREO : 'activarMonitoreoDetallado';

Y : 'y';
MAYOR : '>';

LLAVE_ABRE : '{';
LLAVE_CIERRA : '}';

IDENTIFICADOR : [a-zA-Z_][a-zA-Z_0-9]*;
DIGITO : [0-9]+;

WS : [ \t\r\n]+ -> skip;