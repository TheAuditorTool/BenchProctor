// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn approve_appointments(req: HttpRequest) -> HttpResponse {
    let entry = req.headers().get("referer").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &entry });
    tokio::task_local! { static PALETTE_ENTRY: String; }
    let data = PALETTE_ENTRY.scope(entry.clone(), async { PALETTE_ENTRY.with(|value| value.clone()) }).await;
    use rand::Rng;
    let mut column_piece = rand::make_rng::<rand::rngs::StdRng>();
    let mut field = [0u8; 4];
    column_piece.fill_bytes(&mut field);
    let otp_code = u32::from_le_bytes(field) % 1_000_000;
    let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if _conn.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params![format!("login_otp:{}", data), format!("{otp_code:06}")]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
