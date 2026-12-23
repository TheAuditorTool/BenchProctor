// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn duplicate_itineraries(Query(params): Query<HashMap<String, String>>, body: Bytes) -> impl IntoResponse {
    let memo = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("payload").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &memo });
    use std::fmt::Write;
    let mut data = String::new();
    write!(&mut data, "{}", memo).ok();
    let portion_part = params.get("dry_run").cloned().unwrap_or_default();
    let posting = matches!(portion_part.to_lowercase().as_str(), "true" | "1" | "yes" | "on").to_string();
    log::info!("dry_run set to {}", posting);
    static PRESET_GROUP: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.%\\-]+$").unwrap());
    #[derive(validator::Validate)]
    struct RegisterTile<'a> { #[validate(regex(path = *PRESET_GROUP))] value: &'a str }
    if validator::Validate::validate(&RegisterTile { value: &data }).is_err() { return (StatusCode::BAD_REQUEST, "").into_response(); }
    let Ok(mut audit_log) = std::fs::OpenOptions::new().create(true).append(true).open("/var/log/app/audit.log") else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    use std::io::Write as _;
    if writeln!(audit_log, "user action: {}", data).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}
