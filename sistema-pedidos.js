// 1. Simulador de descarga (LA API)
const descargarPagina = (url) => new Promise((resolve, reject) => {
    const tiempo = Math.random() * 1000 + 500; 
    setTimeout(() => {
        // Simular fallo aleatorio (20%)
        if (Math.random() < 0.2) {
            reject(new Error(`Error 404 en ${url}`));
        } else {
            resolve({ 
                url, 
                datos: `Contenido de ${url}`, 
                tamaño: Math.floor(Math.random() * 100) + 'kb' 
            });
        }
    }, tiempo);
});

// 2. La función principal (EL SCRAPER)
async function scraperRobusto(urls) {
    console.log(`🕷️ Iniciando scraping de ${urls.length} páginas...`);
    
    // IMPORTANTE: Aquí definimos 'inicio' para que no dé ReferenceError luego
    const inicio = Date.now();

    // Preparamos las promesas
    const promesasDeDescarga = urls.map(url => descargarPagina(url));

    // Lanza todas las descargas y espera (Promise.allSettled)
    const resultados = await Promise.allSettled(promesasDeDescarga);

    // --- PROCESAR RESULTADOS ---

    // Filtrar Exitosos (status: 'fulfilled')
    const exitosos = resultados
        .filter(r => r.status === 'fulfilled')
        .map(r => r.value);

    // Filtrar Fallidos (status: 'rejected')
    const fallidos = resultados
        .filter(r => r.status === 'rejected')
        .map(r => r.reason);

    // --- REPORTE FINAL ---
    const tiempoTotal = Date.now() - inicio; // ¡Aquí usamos la variable 'inicio'!
    
    console.log('\n📊 REPORTE DE SCRAPING');
    console.log(`⏱️ Tiempo total: ${tiempoTotal}ms`);
    console.log(`✅ Descargados: ${exitosos.length}`);
    console.log(`❌ Fallidos: ${fallidos.length}`);

    if (exitosos.length > 0) {
        console.log('--- Datos recuperados ---');
        exitosos.forEach(d => console.log(` 📄 ${d.url}: ${d.tamaño}`));
    }

    if (fallidos.length > 0) {
        console.log('--- Errores encontrados ---');
        fallidos.forEach(f => console.log(` ⚠️ ${f.message}`));
    }

    return { exitosos, fallidos };
}

// 3. Ejecución
const urlsObjetivo = [
    'https://sitio1.com', 'https://sitio2.com', 'https://sitio3.com',
    'https://sitio4.com', 'https://sitio5.com'
];

scraperRobusto(urlsObjetivo);