// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn reconcile_menus(body: web::Bytes) -> HttpResponse {
    let entry = String::from_utf8_lossy(&body).to_string();
    crate::shared::store_session("data", &entry);
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/menus/reconcile", actix_web::web::post().to(reconcile_menus));
}
