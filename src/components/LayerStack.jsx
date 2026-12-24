import { layerStack } from '../data/portfolio.js';
import '../styles/LayerStack.css';

// A 3D "exploded" view of the app: interface on top, API in the middle, database below.
export default function LayerStack() {
  const { screenshot, apiRoutes, dbModels } = layerStack;

  return (
    <div
      className="layer-stack"
      role="img"
      aria-label="3D view of the Real-Time News Alerts app in three layers: interface, API and database."
    >
      <div className="layer-stack__rig">
        <div className="layer-stack__shadow" />

        <div className="layer layer--db">
          <span className="layer__title">MongoDB</span>
          <div className="layer__models">
            {dbModels.map((model) => (
              <span key={model.name}>
                <span className="layer__model-name">{model.name}</span>
                {model.fields}
              </span>
            ))}
          </div>
        </div>

        <div className="layer layer--api">
          <span className="layer__title">Express API</span>
          <ul>
            {apiRoutes.map((route) => (
              <li key={route.path}>
                <span className="layer__method">{route.method}</span>
                {route.path}
              </li>
            ))}
          </ul>
        </div>

        <div className="layer layer--ui">
          <img src={screenshot} alt="" draggable="false" />
        </div>
      </div>
    </div>
  );
}
