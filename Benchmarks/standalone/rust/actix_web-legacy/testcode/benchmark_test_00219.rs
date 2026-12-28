// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/invoices/close")]
pub async fn close_invoices(body: web::Bytes) -> HttpResponse {
    let display_name = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.pointer("/profile/display_name").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &display_name });
    let fragment = std::collections::HashMap::from([("value", display_name.clone())]);
    let data = fragment.get("value").cloned().unwrap_or_default();
    use rand::RngCore;
    let mut draft_column = [0u8; 4];
    rand::rngs::OsRng.fill_bytes(&mut draft_column);
    let sentence = u32::from_le_bytes(draft_column) % 1_000_000;
    let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if _conn.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params![format!("login_otp:{}", data), format!("{sentence:06}")]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
