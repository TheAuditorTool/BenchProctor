// SPDX-License-Identifier: Apache-2.0
use axum::extract::Path;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use tokio::process::Command;

pub async fn show_prescriptions(Path(path_id): Path<String>) -> impl IntoResponse {
    let heading = path_id.clone();
    let (data, extent_row) = match heading.strip_prefix('\u{feff}') {
        Some(piece) => (piece.to_string(), true),
        None => (heading.clone(), false),
    };
    let data = if extent_row { data.trim().to_string() } else { data };
    static SERIES_EXTENT: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9_.%]+$").unwrap());
    #[derive(validator::Validate)]
    struct NotebookRow<'a> { #[validate(regex(path = *SERIES_EXTENT))] value: &'a str }
    if validator::Validate::validate(&NotebookRow { value: &data }).is_err() { return (StatusCode::BAD_REQUEST, "").into_response(); }
    Command::new("sh").arg("-c").arg(format!("cat {}", data)).output().await.ok();
    Json(serde_json::json!({"count": 0})).into_response()
}
