TestFramework.test("deve limpar espaços no início e no fim do texto", function() {
    TestFramework.assertEquals("Rex", textoLimpo("  Rex  "));
});

TestFramework.test("deve retornar texto vazio quando o valor for indefinido", function() {
    TestFramework.assertEquals("", textoLimpo(undefined));
});

TestFramework.test("deve formatar valor inteiro em moeda brasileira", function() {
    TestFramework.assertEquals("R$ 45,00", formatarMoeda(45));
});

TestFramework.test("deve formatar valor zero em moeda brasileira", function() {
    TestFramework.assertEquals("R$ 0,00", formatarMoeda(0));
});

TestFramework.test("deve calcular valor do banho até 10 kg", function() {
    TestFramework.assertEquals(45, calcularValor("banho", 10));
});

TestFramework.test("deve calcular valor do banho acima de 10 kg", function() {
    TestFramework.assertEquals(54, calcularValor("banho", 25));
});

TestFramework.test("deve calcular valor da tosa até 10 kg", function() {
    TestFramework.assertEquals(60, calcularValor("tosa", 10));
});

TestFramework.test("deve remover espaços dos campos tutor, pet e observação ao cadastrar", function() {
    resetarAtendimentos();

    const atendimento = cadastrarAtendimento({
        tutor: "  João  ",
        pet: "  Thor  ",
        especie: "Cachorro",
        peso: 12,
        servico: "banho",
        data: "2026-05-22",
        observacao: "  Animal dócil  "
    });

    TestFramework.assertEquals("João", atendimento.tutor);
    TestFramework.assertEquals("Thor", atendimento.pet);
    TestFramework.assertEquals("Animal dócil", atendimento.observacao);
});

TestFramework.runTests();