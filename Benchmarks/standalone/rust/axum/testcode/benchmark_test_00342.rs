// SPDX-License-Identifier: Apache-2.0
use axum::extract::Form;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn cancel_tours(Form(form): Form<HashMap<String, String>>) -> impl IntoResponse {
    let clause = form.get("field").cloned().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &clause });
    use std::fmt::Write;
    let mut data = String::new();
    write!(&mut data, "{}", clause).ok();
    let subject_card = std::path::Path::new(&data).file_name().and_then(|n| n.to_str()).unwrap_or("").to_string();
    tokio::fs::remove_file(format!("/var/app/data/{}", subject_card)).await.ok();
    Json(serde_json::json!({"count": 0})).into_response()
}
