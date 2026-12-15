// SPDX-License-Identifier: Apache-2.0
use axum::extract::Path;
use axum::http::StatusCode;
use axum::response::IntoResponse;

pub async fn extend_teams(Path(path_id): Path<String>) -> impl IntoResponse {
    let path_value = path_id.clone();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &path_value });
    let data = match path_value.chars().next() { Some(_) => path_value.clone(), None => "default".to_string() };
    (StatusCode::FOUND, [(axum::http::header::LOCATION, data.clone())]).into_response()
}
