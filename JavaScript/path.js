/* массив точек пути будет иметь следующий вид:
  [
    {x: координата, y: координата},
    {x: координата, y: координата},
    ...
  ]
*/


// создаем массив точек, расположенных по кругу
function createPathCircle() {
    const svg = d3.select("svg")
	const width = svg.attr("width")
	const height = svg.attr("height")
    let data = [];
    // используем параметрическую форму описания круга
    // центр расположен в центре svg-элемента, а радиус равен трети высоты/ширины
    for (let t = 0 ; t <= Math.PI * 2; t += 0.1) {
        data.push(
            {x:height/2 + width/10* (2 * Math.cos(t) + Math.cos(2*t)),
             y:height/2 + width/10 * (2 * Math.sin(t) - Math.sin(2*t))}
        );
    }
    return data
}

const drawPath =() => {
	// создаем массив точек
	const dataPoints = createPathCircle();

	const line = d3.line()
		.x((d) => d.x)
		.y((d) => d.y);
    const svg = d3.select("svg")
	// создаем путь на основе массива точек	  
	const path = svg.append('path')
		.attr('d', line(dataPoints))
		.attr('fill', 'none')
        .attr("stroke", "none");
	return path;	
}

function translateAlong(path, scale, angle) {
    const length = path.getTotalLength();
    return function() {
        return function(t) {
            const {x, y} = path.getPointAtLength(t * length);
            const scaleX = (scale[2] - scale[0]) * t + Number(scale[0]);
            const scaleY = (scale[3] - scale[1]) * t + Number(scale[1]);
            const rotate = (angle[0] - angle[1]) * t + Number(angle[0]);
            return `translate(${x},${y})
                    scale(${scaleX},${scaleY})
                    rotate(${rotate})`;
        }
    }
}