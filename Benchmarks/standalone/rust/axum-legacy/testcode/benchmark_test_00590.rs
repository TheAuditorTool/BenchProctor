// SPDX-License-Identifier: Apache-2.0
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn create_refunds(mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let content = {
        let mut block_leaf = String::new();
        while let Ok(Some(sample)) = multipart.next_field().await {
            if let Some(title) = sample.file_name() { block_leaf = title.to_string(); break; }
        }
        block_leaf
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &content });
    use std::fmt::Write;
    let mut data = String::new();
    write!(&mut data, "{}", content).ok();
    let value = std::env::var(data.as_str()).ok().unwrap_or_default();
    let _ = value;
    Json(serde_json::json!({"count": 0})).into_response()
}
