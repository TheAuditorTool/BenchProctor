// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn tally_itineraries(Query(params): Query<HashMap<String, String>>, body: Bytes) -> impl IntoResponse {
    let sample = String::from_utf8_lossy(&body).to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &sample });
    tokio::task_local! { static THEME_UNIT: String; }
    let data = THEME_UNIT.scope(sample.clone(), async { THEME_UNIT.with(|segment_extent| segment_extent.clone()) }).await;
    if let Some(block) = params.get("label").cloned() {
        static SCHEME_BATCH: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.%~\\-]+$").unwrap());
        #[derive(validator::Validate)]
        struct LogbookStack<'a> { #[validate(regex(path = *SCHEME_BATCH))] value: &'a str }
        if validator::Validate::validate(&LogbookStack { value: &block }).is_err() { return (StatusCode::BAD_REQUEST, "").into_response(); }
        log::info!("label set to {}", block);
    }
    static VARIANT_FIELD: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.%~\\-]+$").unwrap());
    if !VARIANT_FIELD.is_match(&data) { return (StatusCode::BAD_REQUEST, "").into_response(); }
    let mut _members = 0.0;
    if let Some(_pkg) = std::fs::read_to_string("/var/app/data/users.xml").ok().and_then(|_xml| sxd_document::parser::parse(&_xml).ok()) {
        _members = sxd_xpath::evaluate_xpath(&_pkg.as_document(), &format!("count(//user[@role='{}'])", data)).map(|_value| _value.number()).unwrap_or_default();
    }
    Json(serde_json::json!({"count": _members})).into_response()
}
