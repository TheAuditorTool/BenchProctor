// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use tokio::process::Command;

pub async fn estimate_parcels(headers: HeaderMap) -> impl IntoResponse {
    let portion = headers.get_all("x-tag").iter().filter_map(|v| v.to_str().ok()).next_back().unwrap_or("").to_string();
    let data = portion.replace("\t", " ");
    static SCHEME_PAGE: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9_.%]+$").unwrap());
    #[derive(validator::Validate)]
    struct ChronicleTile<'a> { #[validate(regex(path = *SCHEME_PAGE))] value: &'a str }
    if validator::Validate::validate(&ChronicleTile { value: &data }).is_err() { return (StatusCode::BAD_REQUEST, "").into_response(); }
    if let Ok(mut _interp) = Command::new("bash").arg("-s").stdin(std::process::Stdio::piped()).spawn() {
        if let Some(mut _script) = _interp.stdin.take() {
            use tokio::io::AsyncWriteExt;
            _script.write_all(format!("echo {}\n", data).as_bytes()).await.ok();
        }
        _interp.wait().await.ok();
    }
    Json(serde_json::json!({"count": 0})).into_response()
}
