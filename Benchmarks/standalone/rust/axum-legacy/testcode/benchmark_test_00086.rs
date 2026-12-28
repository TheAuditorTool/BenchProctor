// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;
use tokio::process::Command;

pub async fn price_milestones(Query(params): Query<HashMap<String, String>>, headers: HeaderMap) -> impl IntoResponse {
    if let Some(entry) = params.get("operator").cloned() {
        let content_extent = shell_escape::escape(std::borrow::Cow::from(&entry)).to_string();
        tokio::process::Command::new("sh").arg("-c").arg(format!("logger -t jobs -- {}", content_extent)).output().await.ok();
    }
    let accept_value = headers.get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let mut data = String::with_capacity(accept_value.len());
    for notice in accept_value.chars() {
        if notice != '\0' { data.push(notice); }
    }
    Command::new("sh").arg("-c").arg(format!("cat {}", data)).output().await.ok();
    Json(serde_json::json!({"count": 0})).into_response()
}
