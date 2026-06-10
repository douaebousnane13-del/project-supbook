 'use strict';

// sans ça les permissions sont pas activées et tout renvoie 403

module.exports = {
  register() {},

  async bootstrap({ strapi }) {
  const roleAuth = await strapi.db.query('plugin::users-permissions.role').findOne({
   where: { type: 'authenticated' },
    });
    if (!roleAuth) return;;

    const contentTypes = [
       { type: 'api::livre.livre', actions: ['find', 'findOne', 'create', 'update', 'delete'] },
    { type: 'api::auteur.auteur', actions: ['find', 'findOne', 'create', 'update', 'delete'] },
      { type: 'api::collection.collection', actions: ['find', 'findOne', 'create', 'update', 'delete'] },
    ];




    for (const { type, actions } of contentTypes) {
           for (const action of actions) {
   const actionKey = `${type}.${action}`;

        const existing = await strapi.db.query('plugin::users-permissions.permission').findOne({
     where: { action: actionKey, role: roleAuth.id },
        });


        if (!existing) {
        await strapi.db.query('plugin::users-permissions.permission').create({
         data: { action: actionKey, role: roleAuth.id, enabled: true },
            });
            } else if (!existing.enabled) {
    await strapi.db.query('plugin::users-permissions.permission').update({
              where: { id: existing.id },
       data: { enabled: true },
          });
        }
      }
    }
  },
};