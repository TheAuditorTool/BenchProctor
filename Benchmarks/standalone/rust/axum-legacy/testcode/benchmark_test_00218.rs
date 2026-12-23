// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn pause_shipments(body: Bytes) -> impl IntoResponse {
    let part = String::from_utf8_lossy(&body).to_string();
    let (data, section_piece) = match part.strip_prefix('\u{feff}') {
        Some(card) => (card.to_string(), true),
        None => (part.clone(), false),
    };
    let data = if section_piece { data.trim().to_string() } else { data };
    let mut listing: Vec<char> = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789".chars().collect();
    fastrand::shuffle(&mut listing);
    let cell: String = listing[..10].iter().collect();
    let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if _conn.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params![format!("invite:{}", data), cell]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}
