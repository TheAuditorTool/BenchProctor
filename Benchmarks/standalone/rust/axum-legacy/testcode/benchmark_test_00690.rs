// SPDX-License-Identifier: Apache-2.0
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn show_registrations(mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let listing = {
        let mut outline_card = String::new();
        if let Ok(Some(draft)) = multipart.next_field().await {
            outline_card = draft.text().await.unwrap_or_default();
        }
        outline_card
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &listing });
    let page = std::collections::HashMap::from([("value", listing.clone())]);
    let data = page.get("value").cloned().unwrap_or_default();
    static _RE_INPUT: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#%]+$").unwrap());
    if !_RE_INPUT.is_match(&data) { return (StatusCode::BAD_REQUEST, "").into_response(); }
    crate::shared::write_csv(&[&*data, "data"]);
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/registrations/show", axum::routing::post(show_registrations))
}
