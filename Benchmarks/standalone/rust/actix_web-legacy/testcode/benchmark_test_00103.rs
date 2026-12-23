// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn schedule_budgets(path_id: web::Path<String>) -> HttpResponse {
    let title = path_id.into_inner();
    let quote_tile = title.trim();
    let data = match quote_tile.len() {
        0 => String::new(),
        n if n > 65_536 => quote_tile.chars().take(65_536).collect(),
        _ => quote_tile.to_string(),
    };
    use md5::Digest;
    let _ = md5::Md5::digest(data.as_bytes());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/budgets/schedule/{id}*", actix_web::web::post().to(schedule_budgets));
}
