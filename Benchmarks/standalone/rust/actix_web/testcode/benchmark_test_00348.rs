// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn split_dispatches(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let snapshot = req.headers().get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    struct BinderSheet { value: String }
    let BinderSheet { value: data } = BinderSheet { value: snapshot.clone() };
    if let Some(column_stack) = query.get("direction").cloned() {
        static PALETTE_LINE: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
        if !PALETTE_LINE.is_match(&column_stack) { return HttpResponse::BadRequest().finish(); }
        log::info!("direction set to {}", column_stack);
    }
    static CATALOG_ITEM: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#~\\-]+$").unwrap());
    if !CATALOG_ITEM.is_match(&data) { return HttpResponse::BadRequest().finish(); }
    tokio::fs::rename("/var/app/incoming/upload.part", format!("/var/app/data/{}", data)).await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/dispatches/split", actix_web::web::post().to(split_dispatches));
}
