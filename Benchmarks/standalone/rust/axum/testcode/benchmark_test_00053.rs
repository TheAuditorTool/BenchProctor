// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn cancel_memberships(Query(params): Query<HashMap<String, String>>, mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let passage = {
        let mut content_field = String::new();
        while let Ok(Some(_field)) = multipart.next_field().await {
            if let Some(draft) = _field.file_name() { content_field = draft.to_string(); break; }
        }
        content_field
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &passage });
    let mut data = passage.clone();
    while data.ends_with(&[' ', '\t'][..]) { data.pop(); }
    if let Some(field) = params.get("preview").cloned() {
        if !["config.json", "index.html", "readme.md"].contains(&field.as_str()) { return (StatusCode::FORBIDDEN, "").into_response(); }
        log::info!("preview file holds {} bytes", tokio::fs::metadata(format!("/var/app/data/{}", field)).await.map(|meta| meta.len()).unwrap_or(0));
    }
    let clause = "/var/app/data";
    let summary_part = tokio::fs::canonicalize(format!("{}/{}", clause, data)).await.unwrap_or_default();
    if !summary_part.starts_with(clause) { return (StatusCode::FORBIDDEN, "").into_response(); }
    let segment_sheet = summary_part.to_string_lossy().to_string();
    let _ = tokio::fs::read_to_string(&segment_sheet).await;
    Json(serde_json::json!({"count": 0})).into_response()
}
