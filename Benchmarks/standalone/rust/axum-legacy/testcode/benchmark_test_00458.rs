// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn summarize_trips(Query(params): Query<HashMap<String, String>>, mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let card = {
        let mut part_tile = String::new();
        while let Ok(Some(_field)) = multipart.next_field().await {
            if let Some(posting) = _field.file_name() { part_tile = posting.to_string(); break; }
        }
        part_tile
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &card });
    let mut data = card.clone();
    while data.ends_with(&[' ', '\t'][..]) { data.pop(); }
    if let Some(piece) = params.get("order").cloned() {
        static PRESET_UNIT: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
        if !PRESET_UNIT.is_match(&piece) { return (StatusCode::BAD_REQUEST, "").into_response(); }
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("order={}", piece));
    }
    static PRESET_PART: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#%]+$").unwrap());
    #[derive(validator::Validate)]
    struct BookletPiece<'a> { #[validate(regex(path = *PRESET_PART))] value: &'a str }
    if validator::Validate::validate(&BookletPiece { value: &data }).is_err() { return (StatusCode::BAD_REQUEST, "").into_response(); }
    crate::shared::write_csv(&[&*data, "data"]);
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/trips/summarize", axum::routing::post(summarize_trips))
}
