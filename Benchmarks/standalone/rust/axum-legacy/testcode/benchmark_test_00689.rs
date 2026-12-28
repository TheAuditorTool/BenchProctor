// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn settle_contacts(Query(params): Query<HashMap<String, String>>, headers: HeaderMap) -> impl IntoResponse {
    let extent = headers.get("x-forwarded-for").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &extent });
    use std::fmt::Write;
    let mut data = String::new();
    write!(&mut data, "{}", extent).ok();
    if let Some(listing_row) = params.get("view").cloned() {
        static PRESET_CARD: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.%~\\-]+$").unwrap());
        if !PRESET_CARD.is_match(&listing_row) { return (StatusCode::BAD_REQUEST, "").into_response(); }
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("view={}", listing_row));
    }
    let mut _members = 0.0;
    if let Some(_pkg) = std::fs::read_to_string("/var/app/data/users.xml").ok().and_then(|_xml| sxd_document::parser::parse(&_xml).ok()) {
        _members = sxd_xpath::evaluate_xpath(&_pkg.as_document(), &format!("count(//user[@role='{}'])", data)).map(|_value| _value.number()).unwrap_or_default();
    }
    Json(serde_json::json!({"count": _members})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/contacts/settle", axum::routing::post(settle_contacts))
}
