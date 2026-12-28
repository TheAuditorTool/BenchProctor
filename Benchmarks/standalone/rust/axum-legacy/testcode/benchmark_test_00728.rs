// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::extract::Query;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn plan_facilities(Query(params): Query<HashMap<String, String>>, body: Bytes) -> impl IntoResponse {
    let raw_body = String::from_utf8_lossy(&body).to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &raw_body });
    let heading = std::collections::HashMap::from([("value", raw_body.clone())]);
    let data = heading.get("value").cloned().unwrap_or_default();
    if let Some(draft_panel) = params.get("reference").cloned() {
        static EDITION_GROUP: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("[\\r\\n]|[A-Za-z0-9]{4,}").unwrap());
        let snapshot = EDITION_GROUP.replace_all(&draft_panel, "****").to_string();
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("reference={}", snapshot));
    }
    eprintln!("User action: {}", data);
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/facilities/plan", axum::routing::post(plan_facilities))
}
