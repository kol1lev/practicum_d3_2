// создаем изображение смайлик
// рисуем его относительно точки (0, 0)
function drawSmile(svg) {
    let smile = svg.append("g")

    smile.append("circle") 
        .attr("cx", 0)
        .attr("cy", 0)
        .attr("r", 55)
        .style("fill", "red");

    smile.append("circle") 
        .attr("cx", 0)
        .attr("cy", 0)
        .attr("r", 50)
        .style("fill", "orange");
    
    smile.append("circle") 
        .attr("cx", 0)
        .attr("cy", 0)
        .attr("r", 45)
        .style("fill", "yellow");
    
    smile.append("circle") 
        .attr("cx", 0)
        .attr("cy", 0)
        .attr("r", 40)
        .style("fill", "green");

    smile.append("circle") 
        .attr("cx", 0)
        .attr("cy", 0)
        .attr("r", 35)
        .style("fill", "light-blue");

    smile.append("circle") 
        .attr("cx", 0)
        .attr("cy", 0)
        .attr("r", 30)
        .style("fill", "blue");

    smile.append("circle") 
        .attr("cx", 0)
        .attr("cy", 0)
        .attr("r", 25)
        .style("fill", "purple");
    
    let arc = d3.arc()
       .innerRadius(35)
       .outerRadius(35);    
    smile.attr("class", "smile");
    return smile  
}   