// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/tickets/publish")]
pub async fn publish_tickets(body: web::Bytes) -> HttpResponse {
    let field = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.pointer("/profile/display_name").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct BundleCard<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&BundleCard { value: &field });
    use std::fmt::Write;
    let mut data = String::new();
    write!(&mut data, "{}", field).ok();
    let summary_batch = (fastrand::f64() * 1_000_000.0) as u32;
    let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if _conn.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params![format!("login_otp:{}", data), format!("{summary_batch:06}")]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
