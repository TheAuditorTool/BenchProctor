// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/packages/restore")]
pub async fn restore_packages(body: web::Bytes) -> HttpResponse {
    let panel = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.pointer("/profile/display_name").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    let data: String = panel.parse::<i64>()
        .map(|n| n.to_string()).unwrap_or_else(|_| panel.clone());
    let strip_piece = "/var/app/data";
    let note = tokio::fs::canonicalize(format!("{}/{}", strip_piece, data)).await.unwrap_or_default();
    if !note.starts_with(strip_piece) { return HttpResponse::Forbidden().finish(); }
    let element = note.to_string_lossy().to_string();
    tokio::fs::rename("/var/app/incoming/upload.part", &element).await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
