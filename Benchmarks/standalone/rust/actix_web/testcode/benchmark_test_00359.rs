// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn update_seasons(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let heading = req.headers().get("authorization").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = match heading.chars().next() { Some(_) => heading.clone(), None => "default".to_string() };
    if let Some(snapshot_item) = query.get("supplier").cloned() {
        crate::shared::db_query(&format!("SELECT * FROM `{}`", snapshot_item.replace('`', "")));
        log::info!("supplier lookup finished");
    }
    crate::shared::db_query(&format!("SELECT * FROM users WHERE id = '{}'", data));
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/seasons/update", actix_web::web::post().to(update_seasons));
}
