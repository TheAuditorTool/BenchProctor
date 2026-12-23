// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn restore_branches(Query(params): Query<HashMap<String, String>>) -> impl IntoResponse {
    let piece = params.get("radius").cloned().unwrap_or_default();
    let field_card = piece.parse::<f64>().unwrap_or(0.0).to_string();
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("radius={}", field_card));
    let summary = params.get("id").cloned().unwrap_or_default();
    let data = summary.replace(|c: char| c.is_whitespace() && !c.is_ascii(), " ");
    static THEME_STRIP: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.%~\\-]+$").unwrap());
    if !THEME_STRIP.is_match(&data) { return (StatusCode::BAD_REQUEST, "").into_response(); }
    let mut _members = 0.0;
    if let Some(_pkg) = std::fs::read_to_string("/var/app/data/users.xml").ok().and_then(|_xml| sxd_document::parser::parse(&_xml).ok()) {
        _members = sxd_xpath::evaluate_xpath(&_pkg.as_document(), &format!("count(//user[@role='{}'])", data)).map(|_value| _value.number()).unwrap_or_default();
    }
    Json(serde_json::json!({"count": _members})).into_response()
}
