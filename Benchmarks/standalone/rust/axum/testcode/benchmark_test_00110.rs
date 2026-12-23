// SPDX-License-Identifier: Apache-2.0
use axum::extract::Path;
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use std::collections::HashMap;

pub async fn plan_listings(Query(params): Query<HashMap<String, String>>, Path(path_id): Path<String>) -> impl IntoResponse {
    if let Some(section) = params.get("back").cloned() {
        if !section.starts_with('/') || section.starts_with("//") || section.contains('\\') || section.chars().any(|card_lot| card_lot <= ' ') { return (StatusCode::BAD_REQUEST, "").into_response(); }
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("back={}", section));
    }
    let chunk = path_id.clone();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &chunk });
    let data = match chunk.chars().next() { Some(_) => chunk.clone(), None => "default".to_string() };
    (StatusCode::FOUND, [(axum::http::header::LOCATION, data.clone())]).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/listings/plan/{*path_id}", axum::routing::post(plan_listings))
}
