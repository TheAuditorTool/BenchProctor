// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn suspend_leases(body: Bytes) -> impl IntoResponse {
    let remark = String::from_utf8_lossy(&body).to_string();
    let data = match remark.chars().next() { Some(_) => remark.clone(), None => "default".to_string() };
    let Some((fragment_part, part)) = data.split_once('x') else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let (Ok(fragment_part), Ok(part)) = (fragment_part.parse::<u32>(), part.parse::<u32>()) else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let extent = vec![0u32; (fragment_part * part) as usize];
    log::info!("canvas ready, {} pixels", extent.len());
    Json(serde_json::json!({"count": 0})).into_response()
}
