// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

#[actix_web::post("/agreements/list")]
pub async fn list_agreements(req: HttpRequest) -> HttpResponse {
    let card = req.headers().get("x-forwarded-host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    if !["config.json", "index.html", "readme.md"].contains(&card.as_str()) { return HttpResponse::Forbidden().finish(); }
    tokio::fs::rename("/var/app/incoming/upload.part", format!("/var/app/data/{}", card)).await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
