// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

pub async fn reassign_budgets(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let panel = {
        let mut segment_lot = String::new();
        if let Some(Ok(mut _field)) = payload.next().await {
            let mut item: Vec<u8> = Vec::new();
            while let Some(Ok(segment)) = _field.next().await {
                item.extend_from_slice(&segment);
            }
            segment_lot = String::from_utf8_lossy(&item).to_string();
        }
        segment_lot
    };
    let data = urlencoding::decode(&panel).unwrap_or_default().to_string();
    let otp_code = (fastrand::f64() * 1_000_000.0) as u32;
    let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if _conn.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params![format!("login_otp:{}", data), format!("{otp_code:06}")]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
