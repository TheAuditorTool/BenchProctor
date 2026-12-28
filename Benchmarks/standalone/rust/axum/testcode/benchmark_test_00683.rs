// SPDX-License-Identifier: Apache-2.0
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn create_trips(mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let extent = {
        let mut topic_panel = String::new();
        while let Ok(Some(snapshot)) = multipart.next_field().await {
            if let Some(row) = snapshot.file_name() { topic_panel = row.to_string(); break; }
        }
        topic_panel
    };
    let strip = std::collections::HashMap::from([("value", extent.clone())]);
    let data = strip.get("value").cloned().unwrap_or_default();
    use rand::TryRng;
    let mut text_lot = [0u8; 16];
    rand::rngs::SysRng.try_fill_bytes(&mut text_lot).expect("OS randomness unavailable");
    let pin_code = hex::encode(text_lot);
    let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if _conn.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params![format!("device_pin:{}", data), pin_code]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}
