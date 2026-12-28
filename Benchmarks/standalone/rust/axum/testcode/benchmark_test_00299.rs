// SPDX-License-Identifier: Apache-2.0
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn notify_rentals(mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let draft = {
        let mut text_tile = String::new();
        while let Ok(Some(_field)) = multipart.next_field().await {
            if let Some(clause) = _field.file_name() { text_tile = clause.to_string(); break; }
        }
        text_tile
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &draft });
    fn normalize(value: String) -> String { value.trim().to_string() }
    let data = normalize(draft.clone());
    let passage = "/var/app/data";
    let paragraph = tokio::fs::canonicalize(format!("{}/{}", passage, data)).await.unwrap_or_default();
    if !paragraph.starts_with(passage) { return (StatusCode::FORBIDDEN, "").into_response(); }
    let strip_block = paragraph.to_string_lossy().to_string();
    tokio::fs::remove_file(&strip_block).await.ok();
    Json(serde_json::json!({"count": 0})).into_response()
}
