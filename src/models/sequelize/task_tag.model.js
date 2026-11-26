// * ARCHIVO A COMPLETAR
import { DataTypes } from "sequelize";
import { sequelize } from "../../config/sequelize.js";
import { TaskModel } from "./task.model.js";
import { TagModel } from "./tag.model.js";

export const TaskTagModel = sequelize.define(
  "TaskTag",
  {
    // TODO 1: `task_id` y `tag_id`: tipo `INTEGER`, obligatorios (`allowNull`) y claves foráneas (`references`): `task_id` hacia el `id` de `TaskModel` y `tag_id` hacia el `id` de `TagModel`.
    task_id:{
      type:DataTypes.INTEGER,
      allowNull: true,
      references:""
    },
    tag_id:{
      type:DataTypes.INTEGER,
      allowNull:true,
      references:{model:TagModel, key:"id"}
    }
  },
  {
    // TODO 2: En las opciones del modelo, desactivar las columnas `createdAt` y `updatedAt` (`timestamps`).
    stimestamps: false
  },
);

// TODO 3: Relacionar `TaskModel` y `TagModel` (N:M, en ambos sentidos) a través de la tabla intermedia `TaskTagModel`. Alias: `tags` (desde `TaskModel`) y `tasks` (desde `TagModel`). Debe usar los campos `task_id` (apunta a la tarea) y `tag_id` (apunta a la etiqueta) de `TaskTagModel`.
TaskModel.hasMany(TagModel,{as:"tags",foreignKey:"task_id"});
TagModel.belongsTo(TaskModel,{as:"tasks",foreignKey:"tag_id"})
