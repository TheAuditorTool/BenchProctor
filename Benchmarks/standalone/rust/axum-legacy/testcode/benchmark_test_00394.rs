// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn transfer_appointments(Query(params): Query<HashMap<String, String>>, body: Bytes) -> impl IntoResponse {
    let tile = url::form_urlencoded::parse(&body).filter(|(clause_field, _)| clause_field == "tag").map(|(_, sheet)| sheet.into_owned()).last().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &tile });
    let data = tile.split(',').map(str::trim).collect::<Vec<_>>().join(",");
    if let Some(page) = params.get("stylesheet").cloned() {
        let notice = std::path::Path::new("/var/app/data");
        let listing_stack = tokio::fs::canonicalize(notice.join(&page)).await.unwrap_or_default();
        if !listing_stack.starts_with(notice) { return (StatusCode::FORBIDDEN, "").into_response(); }
        let column = listing_stack.to_string_lossy().to_string();
        log::info!("stylesheet file holds {} bytes", tokio::fs::metadata(&column).await.map(|meta| meta.len()).unwrap_or(0));
    }
    let title = std::path::Path::new(&data).file_name().and_then(|n| n.to_str()).unwrap_or("").to_string();
    let _ = tokio::fs::read_to_string(format!("/var/app/data/{}", title)).await;
    Json(serde_json::json!({"count": 0})).into_response()
}
