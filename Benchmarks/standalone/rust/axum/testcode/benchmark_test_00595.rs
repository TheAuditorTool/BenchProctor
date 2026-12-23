// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::extract::Query;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn unlock_rentals(Query(params): Query<HashMap<String, String>>, body: Bytes) -> impl IntoResponse {
    let topic = params.get("expanded").cloned().unwrap_or_default();
    let outline_batch = matches!(topic.to_lowercase().as_str(), "true" | "1" | "yes" | "on").to_string();
    log::info!("expanded set to {}", outline_batch);
    let graphql_var = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("variables").and_then(|vs| vs.get("input")).and_then(|i| i.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &graphql_var });
    let (data, card) = match graphql_var.strip_prefix('\u{feff}') {
        Some(quote) => (quote.to_string(), true),
        None => (graphql_var.clone(), false),
    };
    let data = if card { data.trim().to_string() } else { data };
    eprintln!("User action: {}", data);
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/rentals/unlock", axum::routing::post(unlock_rentals))
}
