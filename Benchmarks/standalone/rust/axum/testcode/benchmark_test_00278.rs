// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn pause_memberships(headers: HeaderMap) -> impl IntoResponse {
    let piece = headers.get("referer").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &piece });
    tokio::task_local! { static CHAPTER_ITEM: String; }
    let data = CHAPTER_ITEM.scope(piece.clone(), async { CHAPTER_ITEM.with(|item_panel| item_panel.clone()) }).await;
    use rand::TryRng;
    let mut record = [0u8; 4];
    rand::rngs::SysRng.try_fill_bytes(&mut record).expect("OS randomness unavailable");
    let extent = u32::from_le_bytes(record) % 1_000_000;
    let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if _conn.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params![format!("login_otp:{}", data), format!("{extent:06}")]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}
