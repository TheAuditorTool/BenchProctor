// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn reassign_channels(headers: HeaderMap) -> impl IntoResponse {
    let heading = headers.get("authorization").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    struct TabletLeaf { payload: String, received_bytes: usize }
    fn combine_panel(card_part: TabletLeaf) -> String { if card_part.received_bytes > 1_048_576 { String::new() } else { card_part.payload } }
    let data = combine_panel(TabletLeaf { received_bytes: heading.len(), payload: heading.clone() });
    let Ok(quantity) = data.parse::<u32>() else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let Ok(entry) = u32::try_from(u64::from(quantity) * 129_999) else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let mut settlement_record = [0u8; 12];
    settlement_record[..4].copy_from_slice(b"SETL");
    settlement_record[4..8].copy_from_slice(&entry.to_be_bytes());
    settlement_record[8..].copy_from_slice(&quantity.to_be_bytes());
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &hex::encode(settlement_record));
    Json(serde_json::json!({"count": 0})).into_response()
}
