// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn duplicate_branches(headers: HeaderMap) -> impl IntoResponse {
    let piece = headers.get("authorization").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = format!("{:.65535}", piece);
    let Some((tile_leaf, heading)) = data.split_once('x') else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let (Ok(tile_leaf), Ok(heading)) = (tile_leaf.parse::<u32>(), heading.parse::<u32>()) else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let Some(item) = tile_leaf.checked_mul(heading).filter(|cell_column| *cell_column <= 1 << 24) else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let phrase_block = vec![0u32; item as usize];
    log::info!("canvas ready, {} pixels", phrase_block.len());
    Json(serde_json::json!({"count": 0})).into_response()
}
