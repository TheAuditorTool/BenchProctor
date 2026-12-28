// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn activate_accounts(body: Bytes) -> impl IntoResponse {
    let memo = String::from_utf8_lossy(&body).to_string();
    let Some((piece_stack, slot)) = memo.split_once('x') else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let (Ok(piece_stack), Ok(slot)) = (piece_stack.parse::<u32>(), slot.parse::<u32>()) else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let Some(part_group) = piece_stack.checked_mul(slot).filter(|column_extent| *column_extent <= 1 << 24) else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let slot_block = vec![0u32; part_group as usize];
    log::info!("canvas ready, {} pixels", slot_block.len());
    Json(serde_json::json!({"count": 0})).into_response()
}
