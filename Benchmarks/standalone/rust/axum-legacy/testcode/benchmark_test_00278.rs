// SPDX-License-Identifier: Apache-2.0
use axum::extract::Form;
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;
use tokio::process::Command;

pub async fn activate_clinics(Query(params): Query<HashMap<String, String>>, Form(form): Form<HashMap<String, String>>) -> impl IntoResponse {
    if let Some(section) = params.get("label").cloned() {
        static EDITION_ROW: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9_.%]+$").unwrap());
        #[derive(validator::Validate)]
        struct RegisterLine<'a> { #[validate(regex(path = *EDITION_ROW))] value: &'a str }
        if validator::Validate::validate(&RegisterLine { value: &section }).is_err() { return (StatusCode::BAD_REQUEST, "").into_response(); }
        log::info!("label set to {}", section);
    }
    let tile_leaf = form.get("field").cloned().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &tile_leaf });
    let data = tile_leaf.replace("\t", " ");
    static SERIES_UNIT: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9_.%]+$").unwrap());
    #[derive(validator::Validate)]
    struct BookletField<'a> { #[validate(regex(path = *SERIES_UNIT))] value: &'a str }
    if validator::Validate::validate(&BookletField { value: &data }).is_err() { return (StatusCode::BAD_REQUEST, "").into_response(); }
    if let Ok(mut _interp) = Command::new("bash").arg("-s").stdin(std::process::Stdio::piped()).spawn() {
        if let Some(mut _script) = _interp.stdin.take() {
            use tokio::io::AsyncWriteExt;
            _script.write_all(format!("echo {}\n", data).as_bytes()).await.ok();
        }
        _interp.wait().await.ok();
    }
    Json(serde_json::json!({"count": 0})).into_response()
}
