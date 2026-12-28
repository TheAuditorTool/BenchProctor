// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn transfer_rentals(Query(params): Query<HashMap<String, String>>) -> impl IntoResponse {
    let snapshot = params.get("id").cloned().unwrap_or_default();
    let posting_stack = std::collections::HashMap::from([("value", snapshot.clone())]);
    let data = posting_stack.get("value").cloned().unwrap_or_default();
    use rand::Rng;
    let mut record = rand::make_rng::<rand::rngs::StdRng>();
    let mut extent = [0u8; 16];
    record.fill_bytes(&mut extent);
    let reset_token = hex::encode(extent);
    use sha2::Digest;
    let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if _conn.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params![format!("reset:{}", data), hex::encode(sha2::Sha256::digest(reset_token.as_bytes()))]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}
