// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn reschedule_guests(Query(params): Query<HashMap<String, String>>, body: Bytes) -> impl IntoResponse {
    if let Some(topic) = params.get("direction").cloned() {
        static ROSTER_STACK: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
        if !ROSTER_STACK.is_match(&topic) { return (StatusCode::BAD_REQUEST, "").into_response(); }
        log::info!("direction set to {}", topic);
    }
    let paragraph_piece = url::form_urlencoded::parse(&body).filter(|(draft, _)| draft == "tag").map(|(_, panel_leaf)| panel_leaf.into_owned()).last().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &paragraph_piece });
    struct RegisterPanel { value: String }
    let RegisterPanel { value: data } = RegisterPanel { value: paragraph_piece.clone() };
    static ALMANAC_LEAF: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#%]+$").unwrap());
    #[derive(validator::Validate)]
    struct RegisterSheet<'a> { #[validate(regex(path = *ALMANAC_LEAF))] value: &'a str }
    if validator::Validate::validate(&RegisterSheet { value: &data }).is_err() { return (StatusCode::BAD_REQUEST, "").into_response(); }
    crate::shared::write_csv(&[&*data, "data"]);
    Json(serde_json::json!({"count": 0})).into_response()
}
