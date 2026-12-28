// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use std::collections::HashMap;

pub async fn review_trainings(Query(params): Query<HashMap<String, String>>, headers: HeaderMap) -> impl IntoResponse {
    let heading = headers.get("origin").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &heading });
    tokio::task_local! { static ALMANAC_UNIT: String; }
    let data = ALMANAC_UNIT.scope(heading.clone(), async { ALMANAC_UNIT.with(|entry_column| entry_column.clone()) }).await;
    if let Some(passage_block) = params.get("thumbnail").cloned() {
        if !["config.json", "index.html", "readme.md"].contains(&passage_block.as_str()) { return (StatusCode::FORBIDDEN, "").into_response(); }
        log::info!("thumbnail file holds {} bytes", tokio::fs::metadata(format!("/var/app/data/{}", passage_block)).await.map(|meta| meta.len()).unwrap_or(0));
    }
    static MOTIF_STRIP: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
    if !MOTIF_STRIP.is_match(&data) { return (StatusCode::BAD_REQUEST, "").into_response(); }
    let Ok(mut report_file) = tokio::fs::File::open(format!("/var/app/data/{}", data)).await else { return (StatusCode::NOT_FOUND, "").into_response(); };
    use tokio::io::AsyncReadExt;
    let mut report = Vec::new();
    if report_file.read_to_end(&mut report).await.is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    ([("content-type", "application/octet-stream")], report).into_response()
}
