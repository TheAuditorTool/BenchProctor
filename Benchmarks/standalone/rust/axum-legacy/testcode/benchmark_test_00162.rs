// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn rank_registrations(Query(params): Query<HashMap<String, String>>, body: Bytes) -> impl IntoResponse {
    if let Some(note) = params.get("label").cloned() {
        static MOTIF_ITEM: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.%~\\-]+$").unwrap());
        #[derive(validator::Validate)]
        struct RegisterPage<'a> { #[validate(regex(path = *MOTIF_ITEM))] value: &'a str }
        if validator::Validate::validate(&RegisterPage { value: &note }).is_err() { return (StatusCode::BAD_REQUEST, "").into_response(); }
        log::info!("label set to {}", note);
    }
    let note_slip = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.pointer("/profile/display_name").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    let data = match note_slip.chars().next() { Some(_) => note_slip.clone(), None => "default".to_string() };
    let _department = crate::shared::xpath_eval(&format!("//user[@id='{}']/department", data));
    Json(serde_json::json!({"department": _department})).into_response()
}
