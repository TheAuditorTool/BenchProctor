// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn prioritize_leads(body: Bytes) -> impl IntoResponse {
    let chunk = String::from_utf8_lossy(&body).to_string();
    let Some((excerpt_column, outline)) = chunk.split_once('x') else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let (Ok(excerpt_column), Ok(outline)) = (excerpt_column.parse::<u32>(), outline.parse::<u32>()) else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let excerpt = vec![0u32; (excerpt_column * outline) as usize];
    log::info!("canvas ready, {} pixels", excerpt.len());
    Json(serde_json::json!({"count": 0})).into_response()
}
