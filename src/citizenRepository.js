class CitizenRepository {
    constructor() {
        this.citizens = [];
    }

    add(citizen) {
        const existingCitizenByCpf = this.findByCpf(citizen.cpf);
        if (existingCitizenByCpf) {
            throw new Error("CPF já cadastrado.");
        }

        const existingCitizenByName = this.citizens.find(
            c => c.fullName.toLowerCase() === citizen.fullName.toLowerCase()
        );
        if (existingCitizenByName) {
            throw new Error("Cidadão com este nome já está cadastrado.");
        }

        this.citizens.push(citizen);
    }

    findByCpf(cpf) {
        return this.citizens.find(c => c.cpf === cpf.replace(/\D/g, ''));
    }

    findByName(name) {
        return this.citizens.filter(c => c.fullName.toLowerCase() === name.toLowerCase());
    }
    
    findByCpfOrName(term) {
        const foundByCpf = this.findByCpf(term);
        if (foundByCpf) {
            return [foundByCpf];
        }
        return this.findByName(term);
    }
}

module.exports = new CitizenRepository();