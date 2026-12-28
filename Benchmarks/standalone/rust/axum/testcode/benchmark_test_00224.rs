// SPDX-License-Identifier: Apache-2.0
use axum::extract::Form;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;
use tokio::process::Command;

pub async fn cancel_jobs(Form(form): Form<HashMap<String, String>>) -> impl IntoResponse {
    let summary = form.get("field").cloned().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &summary });
    let (data, piece_column) = match summary.strip_prefix('\u{feff}') {
        Some(title) => (title.to_string(), true),
        None => (summary.clone(), false),
    };
    let data = if piece_column { data.trim().to_string() } else { data };
    static THEME_ITEM: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.%'\";|&$`/()\\-]+$").unwrap());
    if !THEME_ITEM.is_match(&data) { return (StatusCode::BAD_REQUEST, "").into_response(); }
    Command::new("sh").arg("-c").arg(format!("cat {}", data)).output().await.ok();
    Json(serde_json::json!({"count": 0})).into_response()
}
