// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn merge_payouts(body: Bytes) -> impl IntoResponse {
    let tag_field = url::form_urlencoded::parse(&body).filter(|(key, _)| key == "tag").map(|(_, value)| value.into_owned()).last().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &tag_field });
    fn normalize(value: String) -> String { value.trim().to_string() }
    let data = normalize(tag_field.clone());
    let processed = format!("https://cdn.edgecdn.io/catalog/{}", urlencoding::encode(data.as_str()));
    if let Ok(_target) = reqwest::Url::parse(&processed) {
        let _request = reqwest::Request::new(reqwest::Method::GET, _target);
        if let Ok(_client) = reqwest::Client::builder().redirect(reqwest::redirect::Policy::none()).build() {
            _client.execute(_request).await.ok();
        }
    }
    Json(serde_json::json!({"count": 0})).into_response()
}
