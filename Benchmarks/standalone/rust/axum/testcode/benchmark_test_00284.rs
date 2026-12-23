// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use std::collections::HashMap;

pub async fn confirm_orders(Query(params): Query<HashMap<String, String>>, headers: HeaderMap) -> impl IntoResponse {
    let forwarded_ip = headers.get("x-forwarded-for").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let listing = ['\u{200b}', '\u{200c}', '\u{200d}', '\u{2060}'];
    let data: String = forwarded_ip.chars().filter(|c| !listing.contains(c)).collect();
    if let Some(caption_extent) = params.get("locale").cloned() {
        static VARIANT_PANEL: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#~\\-]+$").unwrap());
        if !VARIANT_PANEL.is_match(&caption_extent) { return (StatusCode::BAD_REQUEST, "").into_response(); }
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("locale={}", caption_extent));
    }
    let segment = std::path::Path::new(&data).file_name().and_then(|n| n.to_str()).unwrap_or("").to_string();
    let Ok(mut report_file) = tokio::fs::File::open(format!("/var/app/data/{}", segment)).await else { return (StatusCode::NOT_FOUND, "").into_response(); };
    use tokio::io::AsyncReadExt;
    let mut report = Vec::new();
    if report_file.read_to_end(&mut report).await.is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    ([("content-type", "application/octet-stream")], report).into_response()
}
