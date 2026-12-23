// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn approve_estimates(Query(params): Query<HashMap<String, String>>) -> impl IntoResponse {
    let field = params.get("radius").cloned().unwrap_or_default();
    let quote_extent = field.parse::<f64>().unwrap_or(0.0).to_string();
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("radius={}", quote_extent));
    let piece = params.get("id").cloned().unwrap_or_default();
    let data = piece.replace(|c: char| c.is_whitespace() && !c.is_ascii(), " ");
    let mut _members = 0.0;
    if let Some(_pkg) = std::fs::read_to_string("/var/app/data/users.xml").ok().and_then(|_xml| sxd_document::parser::parse(&_xml).ok()) {
        _members = sxd_xpath::evaluate_xpath(&_pkg.as_document(), &format!("count(//user[@role='{}'])", data)).map(|_value| _value.number()).unwrap_or_default();
    }
    Json(serde_json::json!({"count": _members})).into_response()
}
