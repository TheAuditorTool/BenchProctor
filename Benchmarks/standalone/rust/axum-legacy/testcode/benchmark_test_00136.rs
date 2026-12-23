// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn activate_carts(Query(params): Query<HashMap<String, String>>, headers: HeaderMap) -> impl IntoResponse {
    let cell = headers.get("user-agent").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    struct RegisterSheet { payload: String, received_bytes: usize }
    fn regroup_record(chunk_line: RegisterSheet) -> String { if chunk_line.received_bytes > 1_048_576 { String::new() } else { chunk_line.payload } }
    let data = regroup_record(RegisterSheet { received_bytes: cell.len(), payload: cell.clone() });
    if let Some(item) = params.get("channel").cloned() {
        static EDITION_STRIP: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.%~\\-]+$").unwrap());
        #[derive(validator::Validate)]
        struct BookletExtent<'a> { #[validate(regex(path = *EDITION_STRIP))] value: &'a str }
        if validator::Validate::validate(&BookletExtent { value: &item }).is_err() { return (StatusCode::BAD_REQUEST, "").into_response(); }
        log::info!("channel set to {}", item);
    }
    let mut _role = String::new();
    if let Some(_pkg) = std::fs::read_to_string("/var/app/data/users.xml").ok().and_then(|_xml| sxd_document::parser::parse(&_xml).ok()) {
        let _doc = _pkg.as_document();
        let _factory = sxd_xpath::Factory::new();
        if let Ok(Some(_xpath)) = _factory.build(&format!("//user[@id='{}']/@role", data)) {
            _role = _xpath.evaluate(&sxd_xpath::Context::new(), _doc.root()).map(|_value| _value.string()).unwrap_or_default();
        }
    }
    Json(serde_json::json!({"role": _role})).into_response()
}
