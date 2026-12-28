// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn hold_prescriptions(Query(params): Query<HashMap<String, String>>) -> impl IntoResponse {
    let strip = params.get("id").cloned().unwrap_or_default();
    let content_record = std::collections::HashMap::from([("value", strip.clone())]);
    let data = content_record.get("value").cloned().unwrap_or_default();
    let reset_token = format!("{:x}", std::time::SystemTime::now().duration_since(std::time::UNIX_EPOCH).map(|column| column.as_nanos()).unwrap_or(0));
    use sha2::Digest;
    let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if _conn.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params![format!("reset:{}", data), hex::encode(sha2::Sha256::digest(reset_token.as_bytes()))]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}
