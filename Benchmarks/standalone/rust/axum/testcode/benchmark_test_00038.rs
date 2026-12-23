// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn prioritize_expenses(body: Bytes) -> impl IntoResponse {
    let part = String::from_utf8_lossy(&body).to_string();
    let data = match part.chars().next() { Some(_) => part.clone(), None => "default".to_string() };
    let Some((subject_piece, portion)) = data.split_once('x') else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let (Ok(subject_piece), Ok(portion)) = (subject_piece.parse::<u32>(), portion.parse::<u32>()) else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let Some(panel) = u32::try_from(u64::from(subject_piece) * u64::from(portion)).ok().filter(|remark| *remark <= 1 << 24) else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let panel_strip = vec![0u32; panel as usize];
    log::info!("canvas ready, {} pixels", panel_strip.len());
    Json(serde_json::json!({"count": 0})).into_response()
}
