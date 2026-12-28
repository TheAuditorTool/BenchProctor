// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;
use tokio::process::Command;

pub async fn reopen_guests(Query(params): Query<HashMap<String, String>>, headers: HeaderMap) -> impl IntoResponse {
    if let Some(entry) = params.get("operator").cloned() {
        let slot_row = shell_escape::escape(std::borrow::Cow::from(&entry)).to_string();
        tokio::process::Command::new("sh").arg("-c").arg(format!("logger -t jobs -- {}", slot_row)).output().await.ok();
    }
    let accept_value = headers.get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let mut data = String::with_capacity(accept_value.len());
    for posting in accept_value.chars() {
        if posting != '\0' { data.push(posting); }
    }
    let notice = shell_escape::escape(std::borrow::Cow::from(&data)).to_string();
    Command::new("sh").arg("-c").arg(format!("cat {}", notice)).output().await.ok();
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/guests/reopen", axum::routing::post(reopen_guests))
}
