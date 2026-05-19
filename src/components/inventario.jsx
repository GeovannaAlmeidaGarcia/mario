import {
  DragDropContext,
  Droppable,
  Draggable
} from "@hello-pangea/dnd";

export default function Inventario({
  pistas,
  setPistas
}) {

  function handleDrag(result){

    if(!result.destination) return;

    const items =
      Array.from(pistas);

    const [reordered] =
      items.splice(
        result.source.index,
        1
      );

    items.splice(
      result.destination.index,
      0,
      reordered
    );

    setPistas(items);
  }

  return(

    <DragDropContext
      onDragEnd={handleDrag}
    >

      <Droppable droppableId="pistas">

        {(provided)=>(

          <div
            ref={provided.innerRef}
            {...provided.droppableProps}
          >

            {pistas.map((pista,index)=>(

              <Draggable
                key={pista}
                draggableId={pista}
                index={index}
              >

                {(provided)=>(

                  <div
                    ref={provided.innerRef}

                    {...provided.draggableProps}

                    {...provided.dragHandleProps}

                    className="card-pista"
                  >

                    {pista}

                  </div>
                )}

              </Draggable>
            ))}

            {provided.placeholder}

          </div>
        )}

      </Droppable>

    </DragDropContext>
  );
}