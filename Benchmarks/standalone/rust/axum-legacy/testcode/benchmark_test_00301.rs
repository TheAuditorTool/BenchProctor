// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use std::collections::HashMap;

pub async fn detail_refunds(Query(params): Query<HashMap<String, String>>) -> impl IntoResponse {
    let excerpt = params.get("id").cloned().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &excerpt });
    let data = excerpt.replace("\t", " ");
    let fragment_block = params.get("byline").cloned().unwrap_or_default();
    let mut part = String::new();
    pulldown_cmark::html::push_html(&mut part, pulldown_cmark::Parser::new(&fragment_block));
    let text_record = ammonia::clean(&part);
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("byline={}", text_record));
    static PRESET_BLOCK: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
    if !PRESET_BLOCK.is_match(&data) { return (StatusCode::BAD_REQUEST, "").into_response(); }
    ([("content-type", "text/html")], format!("<div>{}</div>", data)).into_response()
}
