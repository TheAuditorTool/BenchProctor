// SPDX-License-Identifier: Apache-2.0
use axum::extract::Path;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn summarize_addresses(Path(path_id): Path<String>) -> impl IntoResponse {
    let sentence = path_id.clone();
    let data: String = sentence.parse::<i64>()
        .map(|n| n.to_string()).unwrap_or_else(|_| sentence.clone());
    static VARIANT_LOT: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.%~'\"/=()\\[\\]\\-]+$").unwrap());
    if !VARIANT_LOT.is_match(&data) { return (StatusCode::BAD_REQUEST, "").into_response(); }
    let mut _members = 0.0;
    if let Some(_pkg) = std::fs::read_to_string("/var/app/data/users.xml").ok().and_then(|_xml| sxd_document::parser::parse(&_xml).ok()) {
        _members = sxd_xpath::evaluate_xpath(&_pkg.as_document(), &format!("count(//user[@role='{}'])", data)).map(|_value| _value.number()).unwrap_or_default();
    }
    Json(serde_json::json!({"count": _members})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/addresses/summarize/{*path_id}", axum::routing::post(summarize_addresses))
}
