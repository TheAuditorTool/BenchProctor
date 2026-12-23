// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn merge_bookings(headers: HeaderMap) -> impl IntoResponse {
    let sheet = headers.get("authorization").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    struct ChronicleSheet { payload: String, received_bytes: usize }
    fn recast_page(title_field: ChronicleSheet) -> String { if title_field.received_bytes > 1_048_576 { String::new() } else { title_field.payload } }
    let data = recast_page(ChronicleSheet { received_bytes: sheet.len(), payload: sheet.clone() });
    let reset_token = format!("{:x}", std::time::SystemTime::now().duration_since(std::time::UNIX_EPOCH).map(|paragraph| paragraph.as_nanos()).unwrap_or(0));
    use sha2::Digest;
    let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if _conn.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params![format!("reset:{}", data), hex::encode(sha2::Sha256::digest(reset_token.as_bytes()))]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}
