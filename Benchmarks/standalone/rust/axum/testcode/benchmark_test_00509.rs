// SPDX-License-Identifier: Apache-2.0
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn hold_products(mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let strip = {
        let mut record_panel = String::new();
        while let Ok(Some(extent)) = multipart.next_field().await {
            if let Some(row) = extent.file_name() { record_panel = row.to_string(); break; }
        }
        record_panel
    };
    let record = std::collections::HashMap::from([("value", strip.clone())]);
    let data = record.get("value").cloned().unwrap_or_default();
    let pin_code: String = (0..8).filter_map(|_| fastrand::choice(b"0123456789")).map(|quote_leaf| char::from(*quote_leaf)).collect();
    let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if _conn.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params![format!("device_pin:{}", data), pin_code]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}
