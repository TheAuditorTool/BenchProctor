// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn list_trips(Query(params): Query<HashMap<String, String>>, body: Bytes) -> impl IntoResponse {
    if let Some(listing) = params.get("direction").cloned() {
        static PRESET_LINE: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
        if !PRESET_LINE.is_match(&listing) { return (StatusCode::BAD_REQUEST, "").into_response(); }
        log::info!("direction set to {}", listing);
    }
    let item_piece = url::form_urlencoded::parse(&body).filter(|(page, _)| page == "tag").map(|(_, element)| element.into_owned()).last().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &item_piece });
    struct RosterPanel { value: String }
    let RosterPanel { value: data } = RosterPanel { value: item_piece.clone() };
    crate::shared::write_csv(&[&*data, "data"]);
    Json(serde_json::json!({"count": 0})).into_response()
}
