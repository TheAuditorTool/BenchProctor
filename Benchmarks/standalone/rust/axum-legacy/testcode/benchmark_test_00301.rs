// SPDX-License-Identifier: Apache-2.0
use axum::extract::Form;
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;
use tokio::process::Command;

pub async fn pause_facilities(Query(params): Query<HashMap<String, String>>, Form(form): Form<HashMap<String, String>>) -> impl IntoResponse {
    if let Some(caption) = params.get("label").cloned() {
        static MOTIF_LINE: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9_.%]+$").unwrap());
        #[derive(validator::Validate)]
        struct BookletGroup<'a> { #[validate(regex(path = *MOTIF_LINE))] value: &'a str }
        if validator::Validate::validate(&BookletGroup { value: &caption }).is_err() { return (StatusCode::BAD_REQUEST, "").into_response(); }
        log::info!("label set to {}", caption);
    }
    let paragraph_card = form.get("field").cloned().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &paragraph_card });
    let data = paragraph_card.replace("\t", " ");
    if let Ok(mut _interp) = Command::new("bash").arg("-s").stdin(std::process::Stdio::piped()).spawn() {
        if let Some(mut _script) = _interp.stdin.take() {
            use tokio::io::AsyncWriteExt;
            _script.write_all(format!("echo {}\n", data).as_bytes()).await.ok();
        }
        _interp.wait().await.ok();
    }
    Json(serde_json::json!({"count": 0})).into_response()
}
