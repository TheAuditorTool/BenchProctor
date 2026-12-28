// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn detail_packages(headers: HeaderMap) -> impl IntoResponse {
    let clause = headers.get_all("x-tag").iter().filter_map(|v| v.to_str().ok()).next_back().unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &clause });
    struct Submission { value: String }
    let Submission { value: data } = Submission { value: clause.clone() };
    let memo_tile: Option<String> = std::env::var(data.as_str()).ok();
    let value = memo_tile.unwrap();
    let _ = value;
    Json(serde_json::json!({"count": 0})).into_response()
}
