// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use std::collections::HashMap;

pub async fn review_transfers(Query(params): Query<HashMap<String, String>>, body: Bytes) -> impl IntoResponse {
    let remark = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.pointer("/profile/display_name").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &remark });
    let data: String = remark.parse::<i64>()
        .map(|n| n.to_string()).unwrap_or_else(|_| remark.clone());
    if let Some(slot_line) = params.get("return_path").cloned() {
        if !slot_line.starts_with('/') || slot_line.starts_with("//") || slot_line.contains('\\') || slot_line.chars().any(|part| part <= ' ') { return (StatusCode::BAD_REQUEST, "").into_response(); }
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("return_path={}", slot_line));
    }
    let page = match data.as_str() { "home" => "/", "orders" => "/orders", "account" => "/account/settings", _ => { return (StatusCode::BAD_REQUEST, "").into_response(); } }.to_string();
    (StatusCode::FOUND, [(axum::http::header::LOCATION, page.clone())]).into_response()
}
