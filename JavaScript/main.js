document.addEventListener("DOMContentLoaded", function() {
    d3.select("#drawBtn").on("click", function(){
        let form = d3.select("form").node();
        draw(form);
    })

    d3.select("#clearBtn").on("click", function(){
        d3.selectAll(".smile").remove();
    });

    let animateCheckbox = d3.select("#animateCheck");
    let animationControls = d3.select("#animationControls");
    let animationInputs = d3.selectAll(".animation-inputs");
    let pathMoveCheck = d3.select("#pathMoveCheck");
    let options = d3.select("#visible-hidden");
    let path  = d3.select("#path");


    d3.select("#animBtn")
    .on("click", function() {
        let form = d3.select("form").node();
        runAnimation(form);
    });
    
    let updateCheck = () => {
        if (pathMoveCheck.node().checked) {  
            options.style("display", "none");
            path.style("display", "inline-block");
        } else {
            path.style("display", "none");
            options.style("display", "inline");
        }
    };


    updateCheck();

    pathMoveCheck.on("click", updateCheck);
  
})

const draw = (dataForm) => { 
	const svg = d3.select("svg");
        
    let pict = drawSmile(svg)
    pict.attr("transform", `translate(${dataForm.cx.value},
                                      ${dataForm.cy.value}) scale(${dataForm.scaleX.value}, ${dataForm.scaleY.value})
                                       rotate(${dataForm.angle.value})`)
        
}


const runAnimation = (dataForm) => {
	const svg = d3.select("svg")
    let pict = drawSmile(svg);

    let scale = [dataForm.scaleX.value, dataForm.scaleY.value,
                 dataForm.scaleX_finish.value, dataForm.scaleY_finish.value];
    let angle = [dataForm.angle.value, dataForm.angle_finish.value];
    let path = drawPath();	
	pict.transition()
    .duration(dataForm.cx.value)
    .attrTween('transform', translateAlong(path.node(), scale, angle));
}