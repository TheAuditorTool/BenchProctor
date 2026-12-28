// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn notify_reviews(body: Bytes) -> impl IntoResponse {
    let extent = url::form_urlencoded::parse(&body).filter(|(sheet_card, _)| sheet_card == "tag").map(|(_, value)| value.into_owned()).last().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &extent });
    let data = match extent.chars().next() { Some(_) => extent.clone(), None => "default".to_string() };
    let mut section = data.clone();
    if section.starts_with(['=', '+', '-', '@', '\t', '\r']) {
        section = format!("'{}", section);
    }
    let section = format!("\"{}\"", section.replace('"', "\"\""));
    let contact_row = [section.as_str(), "active"].join(",");
    let Ok(mut contacts_export) = std::fs::OpenOptions::new().create(true).append(true).open("/var/lib/app/exports/contacts.csv") else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    use std::io::Write as _;
    if writeln!(contacts_export, "{}", contact_row).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/reviews/notify", axum::routing::post(notify_reviews))
}
