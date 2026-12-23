// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;
use tokio::process::Command;

pub async fn pin_reservations(Query(params): Query<HashMap<String, String>>, body: Bytes) -> impl IntoResponse {
    if let Some(caption) = params.get("theme").cloned() {
        static ROSTER_ITEM: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9_.%]+$").unwrap());
        if !ROSTER_ITEM.is_match(&caption) { return (StatusCode::BAD_REQUEST, "").into_response(); }
        log::info!("theme set to {}", caption);
    }
    let subject_column = url::form_urlencoded::parse(&body).filter(|(heading, _)| heading == "tag").map(|(_, value)| value.into_owned()).last().unwrap_or_default();
    let data = subject_column.replace(|c: char| c.is_whitespace() && !c.is_ascii(), " ");
    if let Ok(mut _interp) = Command::new("bash").arg("-s").stdin(std::process::Stdio::piped()).spawn() {
        if let Some(mut _script) = _interp.stdin.take() {
            use tokio::io::AsyncWriteExt;
            _script.write_all(format!("echo {}\n", data).as_bytes()).await.ok();
        }
        _interp.wait().await.ok();
    }
    Json(serde_json::json!({"count": 0})).into_response()
}
