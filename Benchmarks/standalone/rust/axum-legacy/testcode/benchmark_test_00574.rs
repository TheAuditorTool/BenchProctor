// SPDX-License-Identifier: Apache-2.0
use axum::extract::Form;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn lock_milestones(Form(form): Form<HashMap<String, String>>) -> impl IntoResponse {
    let entry = form.get("field").cloned().unwrap_or_default();
    let data = entry.replace("\t", " ");
    static MOTIF_STACK: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
    if !MOTIF_STACK.is_match(&data) { return (StatusCode::BAD_REQUEST, "").into_response(); }
    crate::shared::store_session("data", &data);
    Json(serde_json::json!({"count": 0})).into_response()
}
