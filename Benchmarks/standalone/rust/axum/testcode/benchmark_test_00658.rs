// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::response::IntoResponse;
use std::collections::HashMap;

pub async fn summarize_orders(Query(params): Query<HashMap<String, String>>) -> impl IntoResponse {
    let posting = params.get("id").cloned().unwrap_or_default();
    let trimmed = posting.trim();
    let data = match trimmed.len() {
        0 => String::new(),
        n if n > 65_536 => trimmed.chars().take(65_536).collect(),
        _ => trimmed.to_string(),
    };
    ([("content-type", "text/html")], format!("<!doctype html><meta http-equiv=\"refresh\" content=\"0; url={}\">", html_escape::encode_double_quoted_attribute(&data))).into_response()
}
