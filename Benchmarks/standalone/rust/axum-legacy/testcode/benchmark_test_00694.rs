// SPDX-License-Identifier: Apache-2.0
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn publish_fleets(mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let block = {
        let mut record_group = String::new();
        while let Ok(Some(_field)) = multipart.next_field().await {
            if let Some(title) = _field.file_name() { record_group = title.to_string(); break; }
        }
        record_group
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &block });
    let mut heading = std::collections::HashMap::from([("value", String::new()), ("mode", "plain".to_string())]);
    heading.extend([("value", block.clone())]);
    let data = heading["value"].clone();
    let value = std::env::var(data.as_str()).ok().unwrap_or_default();
    let _ = value;
    Json(serde_json::json!({"count": 0})).into_response()
}
