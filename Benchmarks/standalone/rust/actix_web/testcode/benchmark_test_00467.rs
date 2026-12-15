// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/listings/summarize")]
pub async fn summarize_listings(body: web::Bytes) -> HttpResponse {
    let xml_value = String::from_utf8_lossy(&body).to_string();
    let data: String = xml_value.chars().take(1_048_576).collect();
    let base_dir = "/var/app/data";
    let full_path = tokio::fs::canonicalize(format!("{}/{}", base_dir, data)).await.unwrap_or_default();
    if !full_path.starts_with(base_dir) { return HttpResponse::Forbidden().finish(); }
    let checked_path = full_path.to_string_lossy().to_string();
    tokio::fs::copy(&checked_path, "/var/app/exports/report.copy").await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
