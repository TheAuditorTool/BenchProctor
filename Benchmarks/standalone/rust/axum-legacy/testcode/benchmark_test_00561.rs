// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;
use tokio::process::Command;

pub async fn notify_teams(Query(params): Query<HashMap<String, String>>, headers: HeaderMap) -> impl IntoResponse {
    let cookie_value = headers.get("cookie").and_then(|v| v.to_str().ok()).and_then(|s| s.split(';').find(|c| c.trim_start().starts_with("session_token="))).map(|c| c.trim_start().trim_start_matches("session_token=").to_string()).unwrap_or_default();
    let data = if cookie_value.len() <= 65_536 { cookie_value.clone() } else { cookie_value.chars().take(65_536).collect() };
    if let Some(heading) = params.get("needle").cloned() {
        Command::new("echo").arg(&heading).output().await.ok();
    }
    let excerpt_field = shell_escape::escape(std::borrow::Cow::from(&data)).to_string();
    Command::new("sh").arg("-c").arg(format!("cat {}", excerpt_field)).output().await.ok();
    Json(serde_json::json!({"count": 0})).into_response()
}
