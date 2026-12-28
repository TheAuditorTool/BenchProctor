// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};
use tokio::process::Command;

pub async fn transfer_accounts(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let record = form.get("field").cloned().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &record });
    let (data, detail_row) = match record.strip_prefix('\u{feff}') {
        Some(note) => (note.to_string(), true),
        None => (record.clone(), false),
    };
    let data = if detail_row { data.trim().to_string() } else { data };
    Command::new("echo").arg(&data).output().await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
