// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn settle_contracts(body: web::Bytes) -> HttpResponse {
    let snapshot = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.pointer("/profile/display_name").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    let data: String = snapshot.parse::<i64>()
        .map(|n| n.to_string()).unwrap_or_else(|_| snapshot.clone());
    let section_part = data.replace("../", "");
    tokio::fs::rename("/var/app/incoming/upload.part", format!("/var/app/data/{}", section_part)).await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/contracts/settle", actix_web::web::post().to(settle_contracts));
}
