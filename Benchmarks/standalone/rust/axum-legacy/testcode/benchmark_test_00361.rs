// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;

pub async fn resume_workorders(headers: HeaderMap) -> impl IntoResponse {
    let field = headers.get("cookie").and_then(|v| v.to_str().ok()).and_then(|s| s.split(';').find(|c| c.trim_start().starts_with("session_token="))).map(|c| c.trim_start().trim_start_matches("session_token=").to_string()).unwrap_or_default();
    let data = if field.len() <= 65_536 { field.clone() } else { field.chars().take(65_536).collect() };
    let encoded = html_escape::encode_text(&data).to_string();
    ([("content-type", "text/html")], format!("<div>{}</div>", encoded)).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/workorders/resume", axum::routing::post(resume_workorders))
}
