# *Pachinoz Restaurante* 
> "Sushi y Ramen, lo mejor de dos mundos"

**Proyecto Final** — *Desarrollo de Aplicaciones Web en la Nube y Móviles*  
**Profesor:** Mtro. Zeus Cobián | **Calendario:** 2026-B  
**Universidad de Guadalajara — CUCEI**

## **Descripción** 
**Pachinoz Restaurante** es una aplicación web modular y responsiva que automatiza los servicios principales de un restaurante, tales como la consulta de menú, gestión de pedidos, reservación de mesas y visualización de sucursales y contacto, mejorando la eficiencia operativa del negocio y la experiencia de usuario.

## **Problema o necesidad que resuelve**  
Actualmente, muchos restaurantes aún dependen de procesos manuales que generan dificultades tanto para el personal como para los clientes. Los menús impresos se desactualizan con facilidad, la toma de pedidos manual es propensa a errores, las reservaciones por llamada saturan las líneas telefónicas y la falta de una plataforma centralizada dificulta que los clientes encuentren horarios, ubicaciones de sucursales o datos de contacto. 

## **Integrantes del equipo**
| Integrante | Rol Asignado |
| :--- | :--- |
| **Cesar Emanuel Hernandez Perez** | `Líder Técnico y Repositorio` |
| **Laura Alejandra Santana Martinez** | `Frontend y Pantallas` |
| **Yara Susana Vera Godinez** | `Funcionalidad y Lógica` |
| **Moisés Alejandro Fernández Hernández** | `UI, README y Evidencias` |

---

## **Tecnologías Utilizadas**
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)

1. Visual Studio Code
2. React
3. HTML
4. CSS
5. JavaScript

## **Herramientas de IA utilizadas**
1. Antigravity: Codificación 
2. Gemini: Correcciones y mejoras 

## **Resumen del uso de la IA**
En este proyecto utilizamos las herramientas de IA para la codificación, sugerencias y correcciones. La arquitectura, las pantallas, las funcionalidades y la lógica de cómo debe funcionar y cuál debería ser el resultado final los definimos nosotros; en este caso, Antigravity construyó lo que le íbamos especificando y Gemini nos dio retroalimentación sobre qué se podía mejorar o si algo no cuadraba.

## **Funcionalidades Principales**
- `Pedidos`: Puedes hacer el pedido de los platillos de tu elección desde el menú; la pantalla de pedidos te calculará el total y podrás modificar la cantidad que quieras, elegir la sucursal, agregar tu nombre, eliminar platillos y confirmar el pedido con un botón.
- `Reservaciones`: Puedes realizar una reservación en la cual se pedirá a qué nombre será, la sucursal, la hora, el día, la cantidad de personas y alguna especificación adicional que le gustaría al cliente (por ejemplo, mesa al aire libre o dentro del establecimiento).

## **Estructura del Proyecto**
La aplicación se divide en **7 módulos principales** (6 pantallas navegables y el pie de página institucional):

```text
pachinoz-app/
├── public/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx          # Barra de navegación superior
│   │   ├── Inicio.jsx          # Bienvenida y accesos rápidos a Menú y Reservaciones
│   │   ├── Menu.jsx            # Listado de platillos en tarjetas con botón "Agregar"
│   │   ├── Pedidos.jsx         # Resumen del carrito, cálculo de total y confirmación
│   │   ├── Reservaciones.jsx   # Formulario de reserva y listado de confirmaciones
│   │   ├── Sucursales.jsx      # Tarjetas con dirección y horarios por sucursal
│   │   ├── Contacto.jsx        # Teléfono, correo electrónico y redes sociales
│   │   └── Footer.jsx          # Pie de página con datos del equipo y la materia
│   ├── data/
│   │   └── menuData.js         # Datos de ejemplo del menú
│   ├── App.jsx                 # Componente raíz y control de navegación
│   └── main.jsx                # Punto de entrada de React
├── index.html
├── package.json
└── README.md
```

## **Instrucciones para ejecutar o instalar**
Si se desea tener el repositorio en local, solo se necesita hacer una copia del mismo.<br/>
1. Con el editor de tu confianza (recomendable Visual Studio Code), crea una carpeta para almacenar el repositorio. 
2. Abre una terminal y escribe el siguiente comando: `git clone (link del repositorio)`
3. Instala las dependencias con el comando: `npm install`
4. Corre la página en local con: `npm run dev`<br/>

## **Enlace a evidencias**
[https://docs.google.com/document/d/1Nua872KrhvpjvGRa8GAxDP0q6NtX8XwEQSg7GiUHHKM/edit?usp=sharing](https://docs.google.com/document/d/1Nua872KrhvpjvGRa8GAxDP0q6NtX8XwEQSg7GiUHHKM/edit?usp=sharing) 

## **Conclusiones**
**Moisés Alejandro Fernández Hernández**: Trabajar con una IA asistente agilizó de forma notable el diseño y la estructuración de las vistas de Inicio, Menú, Sucursales y Contacto en React, permitiendo transformar ideas breves en componentes funcionales y visualmente consistentes en poco tiempo. Además, el proceso dejó ver la importancia de dar contexto preciso como seleccionar el workspace correcto y detallar los estilos existentes en el prompt para que el código generado se integre sin fricciones con el proyecto real. De esta manera, el asistente funciona como un apoyo práctico para acelerar la maquetación y resolver dudas técnicas, manteniendo siempre el criterio del desarrollador para validar, ajustar y escalar el resultado final.<br/>
**Laura Alejandra Santana Martinez**: El utilizar Antigravity para este proyecto me hace ver que puede llegar a ser un poco mas complicado si es que tienes la idea de que quieres pero no sabes como pedirlo, porque si visualizas en tu cabeza que quieres y sabes hacerlo pero no sabes decir que quieres hacer entonces se te hace un poco complicado pedirle a una IA que lo haga, igualmente agarrando las palabras correctas se puede tornar algo fácil, pues te hace toda la estructura también y facilita mas esa parte. <br/>
**Yara Susana Vera Godinez**: El usar Antigravity al hacer el proyecto facilitó demasiado su desarrollo, me sorprendió que con un solo prompt y esperando poquitos minutos puede realizar una página web funcional. Es importante también saber cúal es el prompt ideal y darle el contexto necesario para que lo realice bien, porque también puede salirse de control y afectar archivos que ya estaban bien. Considero que funciona bien como herramienta, pero es bueno entender cómo funciona todo por detrás para corregir errores o incluso detectar vulnerabilidades.<br/>
**Cesar Emanuel Hernandez Perez**: Al final de este proyecto puedo ver lo útil y lo rápido que es implementar todos los conocimientos adquiridos, si bien la IA resuelve gran parte de la chamba, el hecho es que lo creamos nosotros desde cero, que las ideas, el funcionamiento y toda la app salga de nosotros, ya que así tendremos más control, con las implementación de esta herramientas el tiempo de desarrollo se acorta muchísimo pero es necesario saber qué es lo que nos está generando, en sí sintió un poco raro y hasta mal el ver como algo que me tardaria unos dias, lo hizo en 10 minutos. 
