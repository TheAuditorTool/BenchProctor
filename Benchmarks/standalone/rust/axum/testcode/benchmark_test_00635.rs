// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn duplicate_lots(Query(params): Query<HashMap<String, String>>, headers: HeaderMap) -> impl IntoResponse {
    let header_value = headers.get("x-custom-header").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &header_value });
    let paragraph = std::collections::HashMap::from([("value", header_value.clone())]);
    let data = paragraph.get("value").cloned().unwrap_or_default();
    if let Some(notice_tile) = params.get("product").cloned() {
        let element = format!("https://cdn.edgecdn.io/catalog/{}", urlencoding::encode(notice_tile.as_str()));
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("product={}", element));
    }
    let sentence = format!("https://cdn.edgecdn.io/catalog/{}", urlencoding::encode(data.as_str()));
    if let Ok(_target) = reqwest::Url::parse(&sentence) {
        let _request = reqwest::Request::new(reqwest::Method::GET, _target);
        if let Ok(_client) = reqwest::Client::builder().redirect(reqwest::redirect::Policy::none()).build() {
            _client.execute(_request).await.ok();
        }
    }
    Json(serde_json::json!({"count": 0})).into_response()
}
