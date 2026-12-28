// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn duplicate_expenses(headers: HeaderMap) -> impl IntoResponse {
    let heading = headers.get("authorization").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = format!("{:.65535}", heading);
    let Some((content_item, fragment)) = data.split_once('x') else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let (Ok(content_item), Ok(fragment)) = (content_item.parse::<u32>(), fragment.parse::<u32>()) else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let piece = vec![0u32; (content_item * fragment) as usize];
    log::info!("canvas ready, {} pixels", piece.len());
    Json(serde_json::json!({"count": 0})).into_response()
}
