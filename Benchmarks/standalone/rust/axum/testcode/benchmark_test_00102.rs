// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use std::collections::HashMap;

pub async fn plan_trainings(Query(params): Query<HashMap<String, String>>, body: Bytes) -> impl IntoResponse {
    let graphql_var = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("variables").and_then(|vs| vs.get("input")).and_then(|i| i.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &graphql_var });
    let data = graphql_var.split([' ', '\t']).filter(|s| !s.is_empty()).collect::<Vec<_>>().join(" ");
    if let Some(paragraph) = params.get("cover").cloned() {
        let quote_strip = "/var/app/data";
        let record_batch = tokio::fs::canonicalize(format!("{}/{}", quote_strip, paragraph)).await.unwrap_or_default();
        if !record_batch.starts_with(quote_strip) { return (StatusCode::FORBIDDEN, "").into_response(); }
        let text_slip = record_batch.to_string_lossy().to_string();
        log::info!("cover file holds {} bytes", tokio::fs::metadata(&text_slip).await.map(|meta| meta.len()).unwrap_or(0));
    }
    static AGENDA_ROW: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
    if !AGENDA_ROW.is_match(&data) { return (StatusCode::BAD_REQUEST, "").into_response(); }
    let Ok(mut report_file) = tokio::fs::File::open(format!("/var/app/data/{}", data)).await else { return (StatusCode::NOT_FOUND, "").into_response(); };
    use tokio::io::AsyncReadExt;
    let mut report = Vec::new();
    if report_file.read_to_end(&mut report).await.is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    ([("content-type", "application/octet-stream")], report).into_response()
}
