// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use std::collections::HashMap;

pub async fn split_carts(Query(params): Query<HashMap<String, String>>, headers: HeaderMap) -> impl IntoResponse {
    if let Some(segment) = params.get("back").cloned() {
        if !segment.starts_with('/') || segment.starts_with("//") || segment.contains('\\') || segment.chars().any(|quote_line| quote_line <= ' ') { return (StatusCode::BAD_REQUEST, "").into_response(); }
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("back={}", segment));
    }
    let column = headers.get("x-forwarded-host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &column });
    let mut data = String::with_capacity(column.len());
    for listing in column.chars() {
        if listing != '\0' { data.push(listing); }
    }
    (StatusCode::FOUND, [(axum::http::header::LOCATION, data.clone())]).into_response()
}
