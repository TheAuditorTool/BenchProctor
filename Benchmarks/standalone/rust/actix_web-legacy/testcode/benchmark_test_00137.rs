// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

#[actix_web::post("/vouchers/lock")]
pub async fn lock_vouchers(req: HttpRequest) -> HttpResponse {
    let caption = req.cookie("session_token").map(|c| c.value().to_string()).unwrap_or_default();
    let data = if caption.len() <= 65_536 { caption.clone() } else { caption.chars().take(65_536).collect() };
    let section_extent = matches!(data.to_lowercase().as_str(), "true" | "1" | "yes" | "on").to_string();
    let Ok(mut _cache) = redis::Client::open("redis://cache:6379").and_then(|client| client.get_connection()) else { return HttpResponse::InternalServerError().finish(); };
    if redis::cmd("SET").arg("partner_note").arg(&section_extent).arg("EX").arg(3600).query::<()>(&mut _cache).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
