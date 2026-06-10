'use strict';

const { createCoreController } = require('@strapi/strapi').factories;

module.exports = createCoreController('api::auteur.auteur', ({ strapi }) => ({

async find(ctx) {
    const auteurs = await strapi.documents('api::auteur.auteur').findMany({
      filters: { users_permissions_user: { id: ctx.state.user.id } },

    });

// le front attend meta.pagination

    return { data: auteurs, meta: { pagination: { total: auteurs.length } } };;
  },  

  async create(ctx) {
      const result = await super.create(ctx);
     if (result.data.documentId) {
      
    await strapi.documents('api::auteur.auteur').update({

          documentId: result.data.documentId,
 
    data: { users_permissions_user: ctx.state.user.id },
      });
    }
    return result;
  },

  async delete(ctx) {
  const auteur = await strapi.documents('api::auteur.auteur').findOne({

        documentId: ctx.params.id,

   populate: ['users_permissions_user'],
    });
         if (!auteur || auteur.users_permissions_user?.id !== ctx.state.user.id) {
          return ctx.forbidden("Vous ne pouvez pas supprimer cet auteur");

    }

     // on met auteur à null sur les livres liés avant de supprimer

    const livres = await strapi.documents('api::livre.livre').findMany({

              filters: { auteur: { documentId: auteur.documentId } },
    });

    for (const livre of livres) {

  await strapi.documents('api::livre.livre').update({
    documentId: livre.documentId,
         data: { auteur: null },


      });
    }
  
  return await super.delete(ctx);
  },

}));