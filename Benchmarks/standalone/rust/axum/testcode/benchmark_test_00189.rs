// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn reopen_claims(Query(params): Query<HashMap<String, String>>, headers: HeaderMap) -> impl IntoResponse {
    let field = params.get("zoom").cloned().unwrap_or_default();
    let strip_sheet = field.parse::<f64>().unwrap_or(0.0).to_string();
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("zoom={}", strip_sheet));
    let entry = headers.get("user-agent").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = entry.replace(|c: char| c.is_whitespace() && !c.is_ascii(), " ");
    let tile = data.parse::<f64>().unwrap_or(0.0).to_string();
    let _department = crate::shared::xpath_eval(&format!("//user[@id='{}']/department", tile));
    Json(serde_json::json!({"department": _department})).into_response()
}
