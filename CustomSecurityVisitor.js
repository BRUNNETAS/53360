import SecurityDSLVisitor from './generated/SecurityDSLVisitor.js';

export default class CustomSecurityVisitor extends SecurityDSLVisitor {

    visitDsl(ctx) {
        let resultado = "";

        for (let regla of ctx.regla()) {
            resultado += this.visit(regla) + "\n";
        }

        return resultado;
    }

    visitRegla(ctx) {
        const condicion = this.visit(ctx.condicion());
        const comando = this.visit(ctx.comando());

        return `if (${condicion}) {\n   ${comando};\n}`;
    }

    visitCondicion(ctx) {
        return ctx.getText();
    }

    visitComando(ctx) {
        return ctx.getText() + "()";
    }
}