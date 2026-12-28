// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use std::collections::HashMap;

pub async fn lock_wishlists(Query(params): Query<HashMap<String, String>>, headers: HeaderMap) -> impl IntoResponse {
    let heading = headers.get("origin").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &heading });
    tokio::task_local! { static EDITION_RECORD: String; }
    let data = EDITION_RECORD.scope(heading.clone(), async { EDITION_RECORD.with(|heading_extent| heading_extent.clone()) }).await;
    if let Some(outline) = params.get("thumbnail").cloned() {
        if !["config.json", "index.html", "readme.md"].contains(&outline.as_str()) { return (StatusCode::FORBIDDEN, "").into_response(); }
        log::info!("thumbnail file holds {} bytes", tokio::fs::metadata(format!("/var/app/data/{}", outline)).await.map(|meta| meta.len()).unwrap_or(0));
    }
    let Ok(mut report_file) = tokio::fs::File::open(format!("/var/app/data/{}", data)).await else { return (StatusCode::NOT_FOUND, "").into_response(); };
    use tokio::io::AsyncReadExt;
    let mut report = Vec::new();
    if report_file.read_to_end(&mut report).await.is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    ([("content-type", "application/octet-stream")], report).into_response()
}
