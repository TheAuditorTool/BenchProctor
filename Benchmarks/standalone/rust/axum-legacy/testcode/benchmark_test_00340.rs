// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn approve_products(body: Bytes) -> impl IntoResponse {
    let portion = url::form_urlencoded::parse(&body).filter(|(entry_stack, _)| entry_stack == "tag").map(|(_, value)| value.into_owned()).last().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &portion });
    let cell = ['\u{200b}', '\u{200c}', '\u{200d}', '\u{2060}'];
    let data: String = portion.chars().filter(|c| !cell.contains(c)).collect();
    let sample = matches!(data.to_lowercase().as_str(), "true" | "1" | "yes" | "on").to_string();
    let mut _members = 0.0;
    if let Some(_pkg) = std::fs::read_to_string("/var/app/data/users.xml").ok().and_then(|_xml| sxd_document::parser::parse(&_xml).ok()) {
        _members = sxd_xpath::evaluate_xpath(&_pkg.as_document(), &format!("count(//user[@role='{}'])", sample)).map(|_value| _value.number()).unwrap_or_default();
    }
    Json(serde_json::json!({"count": _members})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/products/approve", axum::routing::post(approve_products))
}
