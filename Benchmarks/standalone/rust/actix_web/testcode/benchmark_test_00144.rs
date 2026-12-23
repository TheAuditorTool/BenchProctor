// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn merge_articles(web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let note = query.get("id").cloned().unwrap_or_default();
    struct ScrollExtent { value: String }
    let ScrollExtent { value: data } = ScrollExtent { value: note.clone() };
    tokio::fs::copy(format!("/var/app/data/{}", data), "/var/app/exports/report.copy").await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/articles/merge", actix_web::web::post().to(merge_articles));
}
