// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn reserve_tasks(web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let row = query.get("id").cloned().unwrap_or_default();
    let data = String::from_utf8_lossy(&hex::decode(&row).unwrap_or_default()).to_string();
    tokio::fs::write(format!("/var/app/data/{}", data), "data").await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/tasks/reserve", actix_web::web::post().to(reserve_tasks));
}
