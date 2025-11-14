// Dados fictícios para simulação
      const mockData = {
        groups: {
          group1: {
            name: "Grupo Alimentos",
            clients: ["Supermercado ABC", "Distribuidora de Alimentos"],
          },
          group2: {
            name: "Grupo Bebidas",
            clients: ["Bebidas S.A.", "Cervejaria Premium"],
          },
          group3: {
            name: "Grupo Químicos",
            clients: ["Indústria Química XYZ", "Laboratórios ABC"],
          },
        },
        units: ["Centro de Distribuição Norte", "Armazém Sul", "Galpão Leste"],
        pallets: {
          total: 1248,
          new: 450,
          newTreated: 220,
          broken: 142,
          oneWay: 320,
          pbr: 85,
          gdc: 65,
          refurbished: 85,
          byClient: {
            "Supermercado ABC": 320,
            "Bebidas S.A.": 280,
            "Indústria Química XYZ": 240,
            "Distribuidora de Alimentos": 180,
            "Cervejaria Premium": 140,
            "Laboratórios ABC": 88,
          },
          byStatus: {
            new: 450,
            newTreated: 220,
            broken: 142,
            oneWay: 320,
            pbr: 85,
            gdc: 65,
            refurbished: 85,
          },
          byUnit: {
            "Centro de Distribuição Norte": 650,
            "Armazém Sul": 420,
            "Galpão Leste": 178,
          },
          byType: {
            wood: 850,
            plastic: 320,
            metal: 78,
          },
        },
        esg: {
          treesSaved: 124,
          co2Reduction: 56.8, // toneladas
          reuseOpportunities: 42,
        },
        movements: [
          {
            date: "10:30 AM - Hoje",
            client: "Supermercado ABC",
            description:
              "50 pallets de madeira recebidos na CD Norte. Condição: 45 bons, 5 danificados.",
          },
          {
            date: "Ontem",
            client: "Bebidas S.A.",
            description:
              "30 pallets plásticos enviados para o cliente. Todos em boas condições.",
          },
          {
            date: "2 dias atrás",
            client: "",
            description:
              "12 pallets de madeira reparados e retornaram ao estoque ativo.",
          },
          {
            date: "3 dias atrás",
            client: "",
            description:
              "8 pallets danificados sem possibilidade de reparo enviados para reciclagem.",
          },
          {
            date: "5 dias atrás",
            client: "Indústria Química XYZ",
            description: "25 pallets metálicos recebidos no Armazém Sul.",
          },
        ],
        agenda: [
          {
            client: "Supermercado ABC",
            action: "Coleta de vale-pallets",
            date: "18/06/2023",
            status: "pending",
          },
          {
            client: "Bebidas S.A.",
            action: "Entrega de pallets",
            date: "20/06/2023",
            status: "in-progress",
          },
          {
            client: "Indústria Química XYZ",
            action: "Coleta para reciclagem",
            date: "22/06/2023",
            status: "pending",
          },
          {
            client: "Supermercado ABC",
            action: "Verificação de estoque",
            date: "17/06/2023",
            status: "completed",
          },
          {
            client: "Cervejaria Premium",
            action: "Entrega especial",
            date: "25/06/2023",
            status: "pending",
          },
        ],
        inventory: {
          "Centro de Distribuição Norte": {
            new: 200,
            recycled: 150,
            repaired: 100,
            oneWay: 200,
          },
          "Armazém Sul": {
            new: 150,
            recycled: 100,
            repaired: 80,
            oneWay: 90,
          },
          "Galpão Leste": {
            new: 100,
            recycled: 50,
            repaired: 20,
            oneWay: 30,
          },
        },
        inventoryMovement: {
          last7Days: {
            in: [45, 32, 28, 50, 38, 42, 30],
            out: [30, 25, 20, 35, 28, 40, 22],
          },
          last30Days: {
            in: [120, 95, 110, 105],
            out: [90, 80, 85, 95],
          },
          last90Days: {
            in: [350, 400, 380],
            out: [320, 350, 340],
          },
        },
      };

      document.addEventListener("DOMContentLoaded", function () {
        // Inicializa gráficos
        initCharts();

        // Configura filtros
        setupFilters();

        // Preenche selects com dados fictícios
        populateSelects();

        // Configura relatórios
        setupReports();
      });

      function initCharts() {
        // Client Chart
        const clientCtx = document
          .getElementById("clientChart")
          .getContext("2d");
        window.clientChart = new Chart(clientCtx, {
          type: "bar",
          data: getClientChartData(),
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
              legend: {
                display: false,
              },
            },
            scales: {
              y: {
                beginAtZero: true,
                grid: {
                  display: true,
                  color: "rgba(0, 0, 0, 0.05)",
                },
              },
              x: {
                grid: {
                  display: false,
                },
              },
            },
          },
        });

        // Status Chart
        const statusCtx = document
          .getElementById("statusChart")
          .getContext("2d");
        window.statusChart = new Chart(statusCtx, {
          type: "doughnut",
          data: getStatusChartData("status"),
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
              legend: {
                position: "right",
              },
            },
          },
        });

        // ESG Chart - Árvores preservadas
        const esgCtx = document.getElementById("esgChart").getContext("2d");
        window.esgChart = new Chart(esgCtx, {
          type: "bar",
          data: {
            labels: ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun"],
            datasets: [
              {
                label: "Árvores preservadas",
                data: [15, 22, 18, 25, 20, 24],
                backgroundColor: "#2E8B57",
                borderWidth: 0,
              },
            ],
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
              legend: {
                display: false,
              },
            },
            scales: {
              y: {
                beginAtZero: true,
                title: {
                  display: true,
                  text: "Árvores preservadas",
                },
              },
            },
          },
        });

        // CO2 Chart - Redução de emissões
        const co2Ctx = document.getElementById("co2Chart").getContext("2d");
        window.co2Chart = new Chart(co2Ctx, {
          type: "line",
          data: {
            labels: ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun"],
            datasets: [
              {
                label: "Redução de CO₂ (ton)",
                data: [5.2, 7.8, 6.5, 9.2, 8.5, 10.1],
                borderColor: "#4682B4",
                backgroundColor: "rgba(70, 130, 180, 0.1)",
                fill: true,
                tension: 0.3,
              },
            ],
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
              legend: {
                display: false,
              },
            },
            scales: {
              y: {
                beginAtZero: true,
                title: {
                  display: true,
                  text: "Toneladas de CO₂",
                },
              },
            },
          },
        });

        // Reuse Chart - Oportunidades de reutilização
        const reuseCtx = document.getElementById("reuseChart").getContext("2d");
        window.reuseChart = new Chart(reuseCtx, {
          type: "doughnut",
          data: {
            labels: ["Aproveitadas", "Perdidas"],
            datasets: [
              {
                data: [32, 10],
                backgroundColor: ["#2A9D8F", "#E76F51"],
                borderWidth: 0,
              },
            ],
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: "70%",
            plugins: {
              legend: {
                position: "right",
              },
            },
          },
        });

        // Inventory Chart - Estoque por unidade
        const inventoryCtx = document
          .getElementById("inventoryChart")
          .getContext("2d");
        window.inventoryChart = new Chart(inventoryCtx, {
          type: "bar",
          data: getInventoryChartData("all"),
          options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
              x: {
                stacked: true,
                grid: {
                  display: false,
                },
              },
              y: {
                stacked: true,
                beginAtZero: true,
              },
            },
          },
        });

        // Movement Chart - Movimentação de estoque
        const movementCtx = document
          .getElementById("movementChart")
          .getContext("2d");
        window.movementChart = new Chart(movementCtx, {
          type: "line",
          data: getMovementChartData("7"),
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
              legend: {
                position: "top",
              },
            },
            scales: {
              y: {
                beginAtZero: true,
              },
            },
          },
        });
      }

      function getClientChartData() {
        const clients = Object.keys(mockData.pallets.byClient);
        const counts = Object.values(mockData.pallets.byClient);

        return {
          labels: clients,
          datasets: [
            {
              label: "Pallets por Cliente",
              data: counts,
              backgroundColor: [
                "#375265",
                "#516480",
                "#758DA6",
                "#9DB4C8",
                "#C5D4E0",
                "#E1E8ED",
              ],
              borderWidth: 0,
            },
          ],
        };
      }

      function getStatusChartData(viewType) {
        let labels, data;

        switch (viewType) {
          case "type":
            labels = ["Madeira", "Plástico", "Metal"];
            data = [
              mockData.pallets.byType.wood,
              mockData.pallets.byType.plastic,
              mockData.pallets.byType.metal,
            ];
            break;
          case "status":
            labels = [
              "Novo",
              "Novo Tratado",
              "Quebrado",
              "One Way",
              "PBR",
              "GDC",
              "Reformado",
            ];
            data = [
              mockData.pallets.new,
              mockData.pallets.newTreated,
              mockData.pallets.broken,
              mockData.pallets.oneWay,
              mockData.pallets.pbr,
              mockData.pallets.gdc,
              mockData.pallets.refurbished,
            ];
            break;
          default:
            labels = ["Ativos", "Danificados", "Em Manutenção", "Reciclados"];
            data = [
              mockData.pallets.active,
              mockData.pallets.damaged,
              mockData.pallets.maintenance || 64,
              mockData.pallets.recycled,
            ];
        }

        return {
          labels: labels,
          datasets: [
            {
              data: data,
              backgroundColor: [
                "#4CAF50", // Verde - Novo
                "#8BC34A", // Verde claro - Novo Tratado
                "#F44336", // Vermelho - Quebrado
                "#FF9800", // Laranja - One Way
                "#3F51B5", // Azul - PBR
                "#9C27B0", // Roxo - GDC
                "#009688", // Teal - Reformado
              ],
              borderWidth: 0,
            },
          ],
        };
      }

      function getInventoryChartData(filter) {
        const units = Object.keys(mockData.inventory);
        const datasets = [];

        if (filter === "all" || filter === "new") {
          datasets.push({
            label: "Novos",
            data: units.map((unit) => mockData.inventory[unit].new),
            backgroundColor: "#4CAF50",
          });
        }

        if (filter === "all" || filter === "recycled") {
          datasets.push({
            label: "Reciclados",
            data: units.map((unit) => mockData.inventory[unit].recycled),
            backgroundColor: "#2196F3",
          });
        }

        if (filter === "all" || filter === "repaired") {
          datasets.push({
            label: "Reparados",
            data: units.map((unit) => mockData.inventory[unit].repaired),
            backgroundColor: "#FFC107",
          });
        }

        if (filter === "all") {
          datasets.push({
            label: "One Way",
            data: units.map((unit) => mockData.inventory[unit].oneWay),
            backgroundColor: "#FF9800",
          });
        }

        return {
          labels: units,
          datasets: datasets,
        };
      }

      function getMovementChartData(period) {
        const periodData = mockData.inventoryMovement[`last${period}Days`];
        let labels;

        if (period === "7") {
          labels = ["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"];
        } else if (period === "30") {
          labels = ["Sem 1", "Sem 2", "Sem 3", "Sem 4"];
        } else {
          labels = ["Mês 1", "Mês 2", "Mês 3"];
        }

        return {
          labels: labels,
          datasets: [
            {
              label: "Entrada",
              data: periodData.in,
              borderColor: "#4CAF50",
              backgroundColor: "rgba(76, 175, 80, 0.1)",
              fill: true,
              tension: 0.3,
            },
            {
              label: "Saída",
              data: periodData.out,
              borderColor: "#F44336",
              backgroundColor: "rgba(244, 67, 54, 0.1)",
              fill: true,
              tension: 0.3,
            },
          ],
        };
      }

      function setupFilters() {
        // Aplicar filtros
        document
          .getElementById("apply-filters")
          .addEventListener("click", applyFilters);

        // Resetar filtros
        document
          .getElementById("reset-filters")
          .addEventListener("click", resetFilters);

        // Mudança no período do gráfico
        document
          .getElementById("chart-period")
          .addEventListener("change", function () {
            // Simula mudança nos dados
            updateClientChart();
          });

        // Mudança na visualização do gráfico de status
        document
          .getElementById("chart-view")
          .addEventListener("change", function () {
            const viewType = this.value;
            window.statusChart.data = getStatusChartData(viewType);
            window.statusChart.update();
          });

        // Filtro de ESG
        document
          .getElementById("esg-period")
          .addEventListener("change", function () {
            updateEsgChart();
          });

        // Filtro de CO2
        document
          .getElementById("co2-period")
          .addEventListener("change", function () {
            updateCo2Chart();
          });

        // Filtro de reutilização
        document
          .getElementById("reuse-period")
          .addEventListener("change", function () {
            updateReuseChart();
          });

        // Filtro de inventário
        document
          .getElementById("inventory-filter")
          .addEventListener("change", function () {
            const filter = this.value;
            window.inventoryChart.data = getInventoryChartData(filter);
            window.inventoryChart.update();
          });

        // Filtro de movimentação
        document
          .getElementById("movement-period")
          .addEventListener("change", function () {
            const period = this.value;
            window.movementChart.data = getMovementChartData(period);
            window.movementChart.update();
          });

        // Filtro de movimentações
        document
          .getElementById("movement-filter")
          .addEventListener("change", function () {
            // Na implementação real, isso filtraria as movimentações exibidas
            console.log(
              "Filtrar movimentações pelos últimos",
              this.value,
              "dias"
            );
          });

        // Filtro de agenda
        document
          .getElementById("agenda-filter")
          .addEventListener("change", function () {
            // Na implementação real, isso filtraria os itens da agenda
            console.log("Filtrar agenda pelos próximos", this.value, "dias");
          });
      }

      function setupReports() {
        // Botão para gerar relatório
        document
          .getElementById("generate-report")
          .addEventListener("click", function () {
            document.getElementById("report-section").style.display = "block";
          });

        // Fechar seção de relatórios
        document
          .getElementById("close-report")
          .addEventListener("click", function () {
            document.getElementById("report-section").style.display = "none";
          });

        // Cancelar geração de relatório
        document
          .getElementById("cancel-report")
          .addEventListener("click", function () {
            document.getElementById("report-section").style.display = "none";
          });

        // Gerar relatório
        document
          .getElementById("generate-report-btn")
          .addEventListener("click", function () {
            const reportType = document.getElementById("report-type").value;
            const reportPeriod = document.getElementById("report-period").value;
            const reportFormat = document.getElementById("report-format").value;

            alert(
              `Relatório do tipo ${reportType} para o período ${reportPeriod} será gerado no formato ${reportFormat}. Em uma implementação real, isso baixaria o arquivo.`
            );

            document.getElementById("report-section").style.display = "none";
          });
      }

      function applyFilters() {
        const clientGroup = document.getElementById("client-group").value;
        const client = document.getElementById("client").value;
        const unit = document.getElementById("unit").value;
        const status = document.getElementById("status").value;

        // Simula filtragem de dados
        console.log("Aplicando filtros:", {
          clientGroup,
          client,
          unit,
          status,
        });

        // Atualiza os cards com dados filtrados (simulação)
        if (clientGroup || client || unit || status) {
          // Dados filtrados - na prática viriam de uma API
          const filteredData = {
            total: 850,
            new: 320,
            newTreated: 150,
            broken: 80,
            oneWay: 220,
            pbr: 60,
            gdc: 50,
            refurbished: 70,
            recycled: 50,
          };

          document.getElementById("total-pallets").textContent =
            filteredData.total.toLocaleString();
          document.getElementById("recycled-pallets").textContent =
            filteredData.recycled.toLocaleString();
          document.getElementById("repair-pallets").textContent =
            filteredData.broken.toLocaleString();
          document.getElementById("damaged-pallets").textContent =
            filteredData.broken.toLocaleString();
          document.getElementById("oneway-pallets").textContent =
            filteredData.oneWay.toLocaleString();
          document.getElementById("refurbished-pallets").textContent =
            filteredData.refurbished.toLocaleString();

          // Atualiza gráficos
          updateClientChart();
          window.statusChart.data = getStatusChartData("status");
          window.statusChart.update();
          updateEsgChart();
          updateCo2Chart();
          updateReuseChart();
        } else {
          resetFilters();
        }
      }

      function resetFilters() {
        // Reseta os selects
        document.getElementById("client-group").value = "";
        document.getElementById("client").value = "";
        document.getElementById("unit").value = "";
        document.getElementById("status").value = "";
        document.getElementById("date-from").value = "";
        document.getElementById("date-to").value = "";

        // Volta aos dados originais
        document.getElementById("total-pallets").textContent =
          mockData.pallets.total.toLocaleString();
        document.getElementById("recycled-pallets").textContent =
          mockData.pallets.recycled.toLocaleString();
        document.getElementById("repair-pallets").textContent =
          mockData.pallets.broken.toLocaleString();
        document.getElementById("damaged-pallets").textContent =
          mockData.pallets.broken.toLocaleString();
        document.getElementById("oneway-pallets").textContent =
          mockData.pallets.oneWay.toLocaleString();
        document.getElementById("refurbished-pallets").textContent =
          mockData.pallets.refurbished.toLocaleString();

        // Atualiza gráficos
        updateClientChart();
        window.statusChart.data = getStatusChartData("status");
        window.statusChart.update();
        updateEsgChart();
        updateCo2Chart();
        updateReuseChart();
      }

      function updateClientChart() {
        // Simula mudança nos dados do gráfico com base no período selecionado
        const period = document.getElementById("chart-period").value;
        let data;

        if (period === "30") {
          data = [300, 250, 200, 150, 120, 70];
        } else if (period === "90") {
          data = [950, 800, 700, 500, 400, 200];
        } else {
          data = [320, 280, 240, 180, 140, 88];
        }

        window.clientChart.data.datasets[0].data = data;
        window.clientChart.update();
      }

      function updateEsgChart() {
        const period = document.getElementById("esg-period").value;
        let data;

        if (period === "30") {
          data = [15, 22, 18, 25, 20, 24, 28];
        } else if (period === "90") {
          data = [45, 52, 48];
        } else {
          data = [120, 135, 140, 130, 145, 150];
        }

        window.esgChart.data.datasets[0].data = data;
        window.esgChart.update();
      }

      function updateCo2Chart() {
        const period = document.getElementById("co2-period").value;
        let data;

        if (period === "30") {
          data = [5.2, 7.8, 6.5, 9.2, 8.5, 10.1, 9.8];
        } else if (period === "90") {
          data = [15.2, 17.8, 19.5];
        } else {
          data = [45.2, 47.8, 49.5, 51.2, 53.8, 56.5];
        }

        window.co2Chart.data.datasets[0].data = data;
        window.co2Chart.update();
      }

      function updateReuseChart() {
        const period = document.getElementById("reuse-period").value;
        let data;

        if (period === "30") {
          data = [32, 10];
        } else if (period === "90") {
          data = [85, 25];
        } else {
          data = [320, 80];
        }

        window.reuseChart.data.datasets[0].data = data;
        window.reuseChart.update();
      }

      function populateSelects() {
        const clientGroupSelect = document.getElementById("client-group");
        const clientSelect = document.getElementById("client");

        // Preenche grupos de clientes
        for (const [id, group] of Object.entries(mockData.groups)) {
          const option = document.createElement("option");
          option.value = id;
          option.textContent = group.name;
          clientGroupSelect.appendChild(option);
        }

        // Preenche unidades
        const unitSelect = document.getElementById("unit");
        mockData.units.forEach((unit) => {
          const option = document.createElement("option");
          option.value = unit.toLowerCase().replace(/\s+/g, "-");
          option.textContent = unit;
          unitSelect.appendChild(option);
        });

        // Atualiza clientes quando grupo muda
        clientGroupSelect.addEventListener("change", function () {
          clientSelect.innerHTML =
            '<option value="">Todos os Clientes</option>';

          if (this.value) {
            const group = mockData.groups[this.value];
            group.clients.forEach((client) => {
              const option = document.createElement("option");
              option.value = client.toLowerCase().replace(/\s+/g, "-");
              option.textContent = client;
              clientSelect.appendChild(option);
            });
          } else {
            // Se nenhum grupo selecionado, mostra todos os clientes
            const allClients = [];
            for (const group of Object.values(mockData.groups)) {
              allClients.push(...group.clients);
            }

            // Remove duplicados (caso algum cliente apareça em mais de um grupo)
            const uniqueClients = [...new Set(allClients)];

            uniqueClients.forEach((client) => {
              const option = document.createElement("option");
              option.value = client.toLowerCase().replace(/\s+/g, "-");
              option.textContent = client;
              clientSelect.appendChild(option);
            });
          }
        });

        // Dispara o evento change para preencher os clientes inicialmente
        clientGroupSelect.dispatchEvent(new Event("change"));

        // Preenche a agenda
        const agendaBody = document.getElementById("agenda-body");
        agendaBody.innerHTML = "";

        mockData.agenda.forEach((item) => {
          const row = document.createElement("tr");

          const clientCell = document.createElement("td");
          clientCell.textContent = item.client;
          row.appendChild(clientCell);

          const actionCell = document.createElement("td");
          actionCell.textContent = item.action;
          row.appendChild(actionCell);

          const dateCell = document.createElement("td");
          dateCell.textContent = item.date;
          row.appendChild(dateCell);

          const statusCell = document.createElement("td");
          const statusBadge = document.createElement("span");
          statusBadge.className = "status-badge ";

          if (item.status === "pending") {
            statusBadge.classList.add("status-pending");
            statusBadge.textContent = "Pendente";
          } else if (item.status === "in-progress") {
            statusBadge.classList.add("status-in-progress");
            statusBadge.textContent = "Em andamento";
          } else {
            statusBadge.classList.add("status-completed");
            statusBadge.textContent = "Concluído";
          }

          statusCell.appendChild(statusBadge);
          row.appendChild(statusCell);

          agendaBody.appendChild(row);
        });

        // Preenche a timeline
        const timeline = document.querySelector(".timeline");
        timeline.innerHTML = "";

        mockData.movements.forEach((movement) => {
          const item = document.createElement("div");
          item.className = "timeline-item";

          const date = document.createElement("div");
          date.className = "timeline-date";
          date.textContent = movement.date;
          item.appendChild(date);

          const content = document.createElement("div");
          content.className = "timeline-content";

          const title = document.createElement("div");
          title.className = "timeline-title";

          if (movement.client) {
            title.textContent = `${movement.client} - ${
              movement.description.split(" ")[0]
            } pallets`;
          } else {
            title.textContent = movement.description.split(" ")[0] + " pallets";
          }

          content.appendChild(title);

          const desc = document.createElement("div");
          desc.className = "timeline-description";
          desc.textContent = movement.description;
          content.appendChild(desc);

          item.appendChild(content);
          timeline.appendChild(item);
        });
      }