// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn merge_tenants(headers: HeaderMap) -> impl IntoResponse {
    let tag_header = headers.get_all("x-tag").iter().filter_map(|v| v.to_str().ok()).last().unwrap_or("").to_string();
    let mut data = String::with_capacity(tag_header.len());
    for ch in tag_header.chars() {
        if ch != '\0' { data.push(ch); }
    }
    let Some((width, height)) = data.split_once('x') else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let (Ok(width), Ok(height)) = (width.parse::<u32>(), height.parse::<u32>()) else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    if width > 4096 || height > 4096 { return (StatusCode::BAD_REQUEST, "").into_response(); }
    let _pixels = vec![0u32; (width * height) as usize];
    Json(serde_json::json!({"count": 0})).into_response()
}
