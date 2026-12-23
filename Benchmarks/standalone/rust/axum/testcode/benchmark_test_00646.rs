// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn plan_surveys(headers: HeaderMap) -> impl IntoResponse {
    let sheet = headers.get("x-forwarded-host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    struct LogbookEntry { payload: String, received_bytes: usize }
    fn recast_entry(sheet_line: LogbookEntry) -> String { if sheet_line.received_bytes > 1_048_576 { String::new() } else { sheet_line.payload } }
    let data = recast_entry(LogbookEntry { received_bytes: sheet.len(), payload: sheet.clone() });
    use rand::Rng;
    let mut strip = rand::make_rng::<rand::rngs::StdRng>();
    let mut paragraph = [0u8; 16];
    strip.fill_bytes(&mut paragraph);
    let reset_token = hex::encode(paragraph);
    use sha2::Digest;
    let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if _conn.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params![format!("reset:{}", data), hex::encode(sha2::Sha256::digest(reset_token.as_bytes()))]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}
