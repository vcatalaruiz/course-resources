const helpModes = {
    tooltip: {
        label: 'Tooltip',
        explanation: 'Aparece junto al control activo y resuelve una duda concreta sin sacar al usuario de la tarea.'
    },
    status: {
        label: 'Barra de estado',
        explanation: 'Muestra una pista breve en una zona fija de la ventana; resulta útil para describir el elemento enfocado.'
    },
    panel: {
        label: 'Panel dinámico',
        explanation: 'Actualiza un panel persistente con información del campo seleccionado y puede incluir ayuda más extensa.'
    },
    inline: {
        label: 'Texto integrado',
        explanation: 'Deja la explicación junto al campo. Es visible sin hover y ayuda a descubrir qué información se espera.'
    }
};

document.querySelectorAll('[data-help-demo]').forEach((demo) => {
    const fields = Array.from(demo.querySelectorAll('[data-demo-field]'));
    const output = demo.querySelector('[data-help-output]');
    const explanation = demo.querySelector('[data-help-explanation]');
    const modeButtons = Array.from(demo.querySelectorAll('[data-help-mode]'));
    let activeField = fields[0];
    let activeMode = 'tooltip';

    const render = () => {
        const mode = helpModes[activeMode];
        output.textContent = `${mode.label} · ${activeField.dataset.label}: ${activeField.dataset.help}`;
        explanation.textContent = mode.explanation;
        modeButtons.forEach((button) => {
            button.setAttribute('aria-pressed', String(button.dataset.helpMode === activeMode));
        });
    };

    const updateField = (event) => {
        if (!(event.target instanceof Element)) return;
        const field = event.target.closest('[data-demo-field]');
        if (!field) return;
        activeField = field;
        render();
    };

    demo.addEventListener('focusin', updateField);
    demo.addEventListener('pointerover', updateField);
    modeButtons.forEach((button) => {
        button.addEventListener('click', () => {
            activeMode = button.dataset.helpMode;
            render();
        });
    });

    render();
});

const releaseSteps = [
    {
        id: 'prepare',
        title: 'Preparar recursos',
        web: {
            description: 'Separa los archivos de interfaz y reúne imágenes, fuentes e iconos. Mantén fuera de la carpeta pública la configuración privada.',
            artifact: 'index.html · css/ · js/ · assets/'
        },
        desktop: {
            description: 'Compila en Release y reúne ejecutable, bibliotecas, recursos y documentación necesarios para instalar la aplicación.',
            artifact: 'publish/Reservas.exe · runtime · assets/'
        }
    },
    {
        id: 'verify',
        title: 'Verificar el funcionamiento',
        web: {
            description: 'Sirve el proyecto en local y comprueba enlaces, formularios, consola, recursos y tamaños de pantalla.',
            artifact: 'Checklist de navegación · consola · resoluciones'
        },
        desktop: {
            description: 'Instala en un entorno limpio, prueba las funciones principales y comprueba que la desinstalación no borre datos que deban conservarse.',
            artifact: 'Resultado de instalación · pruebas · desinstalación'
        }
    },
    {
        id: 'build',
        title: 'Construir el paquete',
        web: {
            description: 'Ejecuta el build de producción para minificar y agrupar los recursos listos para el servidor.',
            artifact: 'npm run build → dist/'
        },
        desktop: {
            description: 'Genera el instalador con las opciones previstas, por ejemplo, instalación típica, completa o personalizada.',
            artifact: 'Reservas-Setup.exe'
        }
    },
    {
        id: 'publish',
        title: 'Distribuir la aplicación',
        web: {
            description: 'Publica el contenido de dist/ en un hosting estático y valida la URL pública y la carga de recursos.',
            artifact: 'Hosting → URL pública'
        },
        desktop: {
            description: 'Entrega el instalador desde un canal controlado e incluye instrucciones de requisitos e instalación.',
            artifact: 'Instalador · manual · versión'
        }
    },
    {
        id: 'update',
        title: 'Planificar actualizaciones',
        web: {
            description: 'Versiona los cambios, reconstruye y vuelve a desplegar. Comprueba cachés y documenta las novedades.',
            artifact: 'Git tag · build · changelog'
        },
        desktop: {
            description: 'Publica una nueva versión y prueba tanto la actualización como la desinstalación antes de distribuirla.',
            artifact: 'Reservas-Setup-1.1.0.exe · changelog'
        }
    }
];

document.querySelectorAll('[data-pipeline-demo]').forEach((demo) => {
    const targetButtons = Array.from(demo.querySelectorAll('[data-pipeline-target]'));
    const stepButtons = Array.from(demo.querySelectorAll('[data-pipeline-step]'));
    const title = demo.querySelector('[data-pipeline-title]');
    const description = demo.querySelector('[data-pipeline-description]');
    const artifact = demo.querySelector('[data-pipeline-artifact]');
    const progress = demo.querySelector('[data-pipeline-progress]');
    let activeTarget = 'web';
    let activeStep = releaseSteps[0].id;

    const render = () => {
        const stepIndex = releaseSteps.findIndex((step) => step.id === activeStep);
        const step = releaseSteps[stepIndex];
        const details = step[activeTarget];

        title.textContent = `${stepIndex + 1}. ${step.title}`;
        description.textContent = details.description;
        artifact.textContent = details.artifact;
        progress.textContent = `Etapa ${stepIndex + 1} de ${releaseSteps.length} · ${activeTarget === 'web' ? 'Aplicación web' : 'Aplicación de escritorio'}`;

        targetButtons.forEach((button) => {
            button.setAttribute('aria-pressed', String(button.dataset.pipelineTarget === activeTarget));
        });
        stepButtons.forEach((button) => {
            button.setAttribute('aria-pressed', String(button.dataset.pipelineStep === activeStep));
        });
    };

    targetButtons.forEach((button) => {
        button.addEventListener('click', () => {
            activeTarget = button.dataset.pipelineTarget;
            render();
        });
    });
    stepButtons.forEach((button) => {
        button.addEventListener('click', () => {
            activeStep = button.dataset.pipelineStep;
            render();
        });
    });

    render();
});
