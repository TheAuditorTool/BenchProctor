// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn price_rosters(Query(params): Query<HashMap<String, String>>, mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let part = {
        let mut excerpt_tile = String::new();
        while let Ok(Some(_field)) = multipart.next_field().await {
            if let Some(paragraph) = _field.file_name() { excerpt_tile = paragraph.to_string(); break; }
        }
        excerpt_tile
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &part });
    let mut data = part.clone();
    while data.ends_with(&[' ', '\t'][..]) { data.pop(); }
    if let Some(draft) = params.get("preview").cloned() {
        if !["config.json", "index.html", "readme.md"].contains(&draft.as_str()) { return (StatusCode::FORBIDDEN, "").into_response(); }
        log::info!("preview file holds {} bytes", tokio::fs::metadata(format!("/var/app/data/{}", draft)).await.map(|meta| meta.len()).unwrap_or(0));
    }
    let _ = tokio::fs::read_to_string(format!("/var/app/data/{}", data)).await;
    Json(serde_json::json!({"count": 0})).into_response()
}
