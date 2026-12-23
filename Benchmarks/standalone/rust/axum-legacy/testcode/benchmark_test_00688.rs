// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use std::collections::HashMap;

pub async fn update_venues(Query(params): Query<HashMap<String, String>>, headers: HeaderMap) -> impl IntoResponse {
    let topic = headers.get_all("x-tag").iter().filter_map(|v| v.to_str().ok()).next_back().unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &topic });
    let part_column = ['\u{200b}', '\u{200c}', '\u{200d}', '\u{2060}'];
    let data: String = topic.chars().filter(|c| !part_column.contains(c)).collect();
    let asked_title = params.get("title").cloned().unwrap_or_default();
    let item = ammonia::clean(&asked_title);
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("title={}", item));
    axum::response::Html(format!("<p class=\"notice\">{}</p>", data)).into_response()
}
