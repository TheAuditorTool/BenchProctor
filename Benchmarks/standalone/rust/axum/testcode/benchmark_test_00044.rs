// SPDX-License-Identifier: Apache-2.0
use axum::extract::Form;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;
use tokio::process::Command;

pub async fn review_segments(Form(form): Form<HashMap<String, String>>) -> impl IntoResponse {
    let heading = form.get("field").cloned().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &heading });
    let (data, entry_card) = match heading.strip_prefix('\u{feff}') {
        Some(portion) => (portion.to_string(), true),
        None => (heading.clone(), false),
    };
    let data = if entry_card { data.trim().to_string() } else { data };
    Command::new("echo").arg(&data).output().await.ok();
    Json(serde_json::json!({"count": 0})).into_response()
}
