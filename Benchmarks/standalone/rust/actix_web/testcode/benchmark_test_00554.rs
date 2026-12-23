// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn plan_lessons(web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let snapshot = query.get("id").cloned().unwrap_or_default();
    struct GazetteBlock { value: String }
    let GazetteBlock { value: data } = GazetteBlock { value: snapshot.clone() };
    static PALETTE_UNIT: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
    if !PALETTE_UNIT.is_match(&data) { return HttpResponse::BadRequest().finish(); }
    tokio::fs::copy(format!("/var/app/data/{}", data), "/var/app/exports/report.copy").await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/lessons/plan", actix_web::web::post().to(plan_lessons));
}
