class Citizen {
    constructor(fullName, cpf) {
        if (!fullName || !cpf) {
            throw new Error("Nome completo e CPF são obrigatórios.");
        }
        this.fullName = fullName;
        this.cpf = this.formatCpf(cpf);
    }

    formatCpf(cpf) {
        return cpf.replace(/\D/g, '');
    }
}

module.exports = Citizen;