document.addEventListener('DOMContentLoaded', () => {
    
    /**
     * 1. Manejo del Formulario Modal de Citas
     */
    const citaForm = document.getElementById('citaForm');
    
    if (citaForm) {
        citaForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Recoger datos (simulación)
            const name = document.getElementById('modalName').value;
            const service = document.getElementById('modalService').value;

            // Simulación de envío
            alert(`✅ Cita confirmada para ${name} en el servicio de ${service}. Recibirás un correo de confirmación. ¡Gracias!`);
            
            // Cerrar modal después de la simulación
            const modalElement = document.getElementById('citaModal');
            const modalInstance = bootstrap.Modal.getInstance(modalElement);
            modalInstance.hide();
            
            // Limpiar el formulario
            citaForm.reset();
        });
    }

    /**
     * 2. Smooth Scroll para Enlaces del Navbar
     * (Asegurado por Bootstrap con data-bs-smooth-scroll="true" en main, 
     * pero se añade JS vanilla para compatibilidad o scroll adicional si fuera necesario).
     */
    document.querySelectorAll('.navbar-nav .nav-link').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId.startsWith('#') && targetId.length > 1) {
                e.preventDefault();
                document.querySelector(targetId).scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

});