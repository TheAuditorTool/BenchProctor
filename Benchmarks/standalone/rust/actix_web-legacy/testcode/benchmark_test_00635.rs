// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

#[actix_web::post("/departments/transfer")]
pub async fn transfer_departments(req: HttpRequest) -> HttpResponse {
    let entry = req.headers().get("x-forwarded-host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let element_slip = entry.trim();
    let data = match element_slip.len() {
        0 => String::new(),
        n if n > 65_536 => element_slip.chars().take(65_536).collect(),
        _ => element_slip.to_string(),
    };
    tokio::fs::write(format!("/var/app/data/{}", data), "data").await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
