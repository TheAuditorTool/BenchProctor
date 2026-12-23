// SPDX-License-Identifier: Apache-2.0
use axum::extract::Path;
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use std::collections::HashMap;

pub async fn reschedule_workorders(Query(params): Query<HashMap<String, String>>, Path(path_id): Path<String>) -> impl IntoResponse {
    if let Some(section) = params.get("back").cloned() {
        if !section.starts_with('/') || section.starts_with("//") || section.contains('\\') || section.chars().any(|summary_stack| summary_stack <= ' ') { return (StatusCode::BAD_REQUEST, "").into_response(); }
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("back={}", section));
    }
    let row = path_id.clone();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &row });
    let data = match row.chars().next() { Some(_) => row.clone(), None => "default".to_string() };
    if !data.starts_with('/') || data.starts_with("//") || data.contains('\\') || data.chars().any(|chunk| chunk <= ' ') { return (StatusCode::BAD_REQUEST, "").into_response(); }
    (StatusCode::FOUND, [(axum::http::header::LOCATION, data.clone())]).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/workorders/reschedule/{*path_id}", axum::routing::post(reschedule_workorders))
}
