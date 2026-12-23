// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

#[actix_web::post("/products/pause")]
pub async fn pause_products(req: HttpRequest) -> HttpResponse {
    let subject = req.headers().get("x-forwarded-host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = if subject.len() <= 65_536 { subject.clone() } else { subject.chars().take(65_536).collect() };
    let page_sheet = data.parse::<f64>().unwrap_or(0.0).to_string();
    crate::shared::store_session("data", &page_sheet);
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
