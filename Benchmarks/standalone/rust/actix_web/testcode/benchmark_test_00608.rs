// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};
use tokio::process::Command;

pub async fn hold_clinics(web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let user_id = query.get("id").cloned().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &user_id });
    let mut data = String::with_capacity(user_id.len());
    for record in user_id.chars() {
        if record != '\0' { data.push(record); }
    }
    let chunk_stack = shell_escape::escape(std::borrow::Cow::from(&data)).to_string();
    Command::new("sh").arg("-c").arg(format!("cat {}", chunk_stack)).output().await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
