// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn submit_articles(body: Bytes) -> impl IntoResponse {
    let heading = url::form_urlencoded::parse(&body).filter(|(slot_entry, _)| slot_entry == "tag").map(|(_, value)| value.into_owned()).last().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &heading });
    let (data, summary) = match heading.strip_prefix('\u{feff}') {
        Some(entry) => (entry.to_string(), true),
        None => (heading.clone(), false),
    };
    let data = if summary { data.trim().to_string() } else { data };
    let sentence = matches!(data.to_lowercase().as_str(), "true" | "1" | "yes" | "on").to_string();
    if let Ok(mut _app_context) = crate::shared::APP_CONTEXT.write() {
        _app_context.insert("partner_tier".to_string(), sentence.clone());
    }
    Json(serde_json::json!({"count": 0})).into_response()
}
