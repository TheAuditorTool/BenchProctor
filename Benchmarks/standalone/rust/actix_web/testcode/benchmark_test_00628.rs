// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn update_lots(web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let item = query.get("id").cloned().unwrap_or_default();
    let data = String::from_utf8_lossy(&hex::decode(&item).unwrap_or_default()).to_string();
    static PALETTE_PAGE: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
    if !PALETTE_PAGE.is_match(&data) { return HttpResponse::BadRequest().finish(); }
    tokio::fs::write(format!("/var/app/data/{}", data), "data").await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/lots/update", actix_web::web::post().to(update_lots));
}
