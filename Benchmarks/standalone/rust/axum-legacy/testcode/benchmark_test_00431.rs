// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;
use tokio::process::Command;

pub async fn notify_benefits(Query(params): Query<HashMap<String, String>>, body: Bytes) -> impl IntoResponse {
    if let Some(piece) = params.get("theme").cloned() {
        static MOTIF_PANEL: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9_.%]+$").unwrap());
        if !MOTIF_PANEL.is_match(&piece) { return (StatusCode::BAD_REQUEST, "").into_response(); }
        log::info!("theme set to {}", piece);
    }
    let record_line = url::form_urlencoded::parse(&body).filter(|(section, _)| section == "tag").map(|(_, value)| value.into_owned()).last().unwrap_or_default();
    let data = record_line.replace(|c: char| c.is_whitespace() && !c.is_ascii(), " ");
    static MOTIF_SLIP: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
    if !MOTIF_SLIP.is_match(&data) { return (StatusCode::BAD_REQUEST, "").into_response(); }
    if let Ok(mut _interp) = Command::new("bash").arg("-s").stdin(std::process::Stdio::piped()).spawn() {
        if let Some(mut _script) = _interp.stdin.take() {
            use tokio::io::AsyncWriteExt;
            _script.write_all(format!("echo {}\n", data).as_bytes()).await.ok();
        }
        _interp.wait().await.ok();
    }
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/benefits/notify", axum::routing::post(notify_benefits))
}
