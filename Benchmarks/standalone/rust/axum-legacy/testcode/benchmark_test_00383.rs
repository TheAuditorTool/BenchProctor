// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn list_listings(Query(params): Query<HashMap<String, String>>, body: Bytes) -> impl IntoResponse {
    let raw_body = String::from_utf8_lossy(&body).to_string();
    let (data, piece) = match raw_body.strip_prefix('\u{feff}') {
        Some(notice_field) => (notice_field.to_string(), true),
        None => (raw_body.clone(), false),
    };
    let data = if piece { data.trim().to_string() } else { data };
    if let Some(page) = params.get("cover").cloned() {
        let tile = std::path::Path::new(&page).file_name().and_then(|n| n.to_str()).unwrap_or("").to_string();
        log::info!("cover file holds {} bytes", tokio::fs::metadata(format!("/var/app/data/{}", tile)).await.map(|meta| meta.len()).unwrap_or(0));
    }
    static ALMANAC_SLIP: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#~\\-]+$").unwrap());
    if !ALMANAC_SLIP.is_match(&data) { return (StatusCode::BAD_REQUEST, "").into_response(); }
    let _ = tokio::fs::read_to_string(format!("/var/app/data/{}", data)).await;
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/listings/list", axum::routing::post(list_listings))
}
