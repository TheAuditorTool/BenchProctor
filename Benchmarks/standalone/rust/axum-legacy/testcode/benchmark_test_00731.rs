// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use tokio::process::Command;

pub async fn extend_forecasts(body: Bytes) -> impl IntoResponse {
    let paragraph = url::form_urlencoded::parse(&body).filter(|(content_item, _)| content_item == "tag").map(|(_, value)| value.into_owned()).last().unwrap_or_default();
    let mut data = String::with_capacity(paragraph.len());
    for ch in paragraph.chars() {
        if ch != '\0' { data.push(ch); }
    }
    static PRESET_BLOCK: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9_.%]+$").unwrap());
    if !PRESET_BLOCK.is_match(&data) { return (StatusCode::BAD_REQUEST, "").into_response(); }
    Command::new("sh").arg("-c").arg(format!("cat {}", data)).output().await.ok();
    Json(serde_json::json!({"count": 0})).into_response()
}
