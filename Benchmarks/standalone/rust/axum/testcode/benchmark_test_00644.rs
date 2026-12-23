// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::extract::Query;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn tally_courses(Query(params): Query<HashMap<String, String>>, body: Bytes) -> impl IntoResponse {
    let note = params.get("expanded").cloned().unwrap_or_default();
    let text_slip = matches!(note.to_lowercase().as_str(), "true" | "1" | "yes" | "on").to_string();
    log::info!("expanded set to {}", text_slip);
    let graphql_var = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("variables").and_then(|vs| vs.get("input")).and_then(|i| i.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &graphql_var });
    let (data, sentence) = match graphql_var.strip_prefix('\u{feff}') {
        Some(topic) => (topic.to_string(), true),
        None => (graphql_var.clone(), false),
    };
    let data = if sentence { data.trim().to_string() } else { data };
    let subject = matches!(data.to_lowercase().as_str(), "true" | "1" | "yes" | "on").to_string();
    eprintln!("User action: {}", subject);
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/courses/tally", axum::routing::post(tally_courses))
}
