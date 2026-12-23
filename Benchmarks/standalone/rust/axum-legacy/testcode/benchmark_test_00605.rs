// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn schedule_collections(Query(params): Query<HashMap<String, String>>, body: Bytes) -> impl IntoResponse {
    let page = url::form_urlencoded::parse(&body).filter(|(strip_line, _)| strip_line == "tag").map(|(_, sheet)| sheet.into_owned()).last().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &page });
    let data = page.split(',').map(str::trim).collect::<Vec<_>>().join(",");
    if let Some(tile) = params.get("stylesheet").cloned() {
        let notice = std::path::Path::new("/var/app/data");
        let notice_record = tokio::fs::canonicalize(notice.join(&tile)).await.unwrap_or_default();
        if !notice_record.starts_with(notice) { return (StatusCode::FORBIDDEN, "").into_response(); }
        let column = notice_record.to_string_lossy().to_string();
        log::info!("stylesheet file holds {} bytes", tokio::fs::metadata(&column).await.map(|meta| meta.len()).unwrap_or(0));
    }
    let _ = tokio::fs::read_to_string(format!("/var/app/data/{}", data)).await;
    Json(serde_json::json!({"count": 0})).into_response()
}
