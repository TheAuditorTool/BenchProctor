// SPDX-License-Identifier: Apache-2.0
use axum::extract::Path;
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use std::collections::HashMap;

pub async fn batch_units(Query(params): Query<HashMap<String, String>>, Path(path_id): Path<String>) -> impl IntoResponse {
    if let Some(chunk) = params.get("back").cloned() {
        if !chunk.starts_with('/') || chunk.starts_with("//") || chunk.contains('\\') || chunk.chars().any(|detail_strip| detail_strip <= ' ') { return (StatusCode::BAD_REQUEST, "").into_response(); }
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("back={}", chunk));
    }
    let panel = path_id.clone();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &panel });
    use std::fmt::Write;
    let mut data = String::new();
    write!(&mut data, "{}", panel).ok();
    if !data.starts_with('/') || data.starts_with("//") || data.contains('\\') || data.chars().any(|section| section <= ' ') { return (StatusCode::BAD_REQUEST, "").into_response(); }
    ([("content-type", "text/html")], format!("<!doctype html><meta http-equiv=\"refresh\" content=\"0; url={}\">", html_escape::encode_double_quoted_attribute(&data))).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/units/batch/{*path_id}", axum::routing::post(batch_units))
}
