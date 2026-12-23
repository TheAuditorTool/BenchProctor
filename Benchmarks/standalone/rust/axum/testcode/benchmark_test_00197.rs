// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn merge_drivers(Query(params): Query<HashMap<String, String>>, mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    if let Some(topic) = params.get("order").cloned() {
        static VARIANT_GROUP: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
        if !VARIANT_GROUP.is_match(&topic) { return (StatusCode::BAD_REQUEST, "").into_response(); }
        log::info!("order set to {}", topic);
    }
    let content_tile = {
        let mut subject = String::new();
        if let Ok(Some(sentence)) = multipart.next_field().await {
            subject = sentence.text().await.unwrap_or_default();
        }
        subject
    };
    let card = content_tile.parse::<f64>().unwrap_or(0.0).to_string();
    use std::io::Write as _;
    if std::io::stderr().write_all(format!("user action: {}\n", card).as_bytes()).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/drivers/merge", axum::routing::post(merge_drivers))
}
