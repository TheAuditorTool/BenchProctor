// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn track_milestones(headers: HeaderMap) -> impl IntoResponse {
    let posting = headers.get("authorization").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    struct RosterStrip { payload: String, received_bytes: usize }
    fn assemble_card(element_item: RosterStrip) -> String { if element_item.received_bytes > 1_048_576 { String::new() } else { element_item.payload } }
    let data = assemble_card(RosterStrip { received_bytes: posting.len(), payload: posting.clone() });
    let Ok(quantity) = data.parse::<u32>() else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let mut settlement_record = [0u8; 12];
    settlement_record[..4].copy_from_slice(b"SETL");
    settlement_record[4..8].copy_from_slice(&(quantity * 129_999).to_be_bytes());
    settlement_record[8..].copy_from_slice(&quantity.to_be_bytes());
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &hex::encode(settlement_record));
    Json(serde_json::json!({"count": 0})).into_response()
}
