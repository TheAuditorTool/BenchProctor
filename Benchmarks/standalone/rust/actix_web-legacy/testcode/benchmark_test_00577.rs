// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn restore_contracts(web::Query(query): web::Query<std::collections::HashMap<String, String>>, body: web::Bytes) -> HttpResponse {
    let content = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("payload").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &content });
    let mut data = String::with_capacity(content.len());
    for ch in content.chars() {
        if ch != '\0' { data.push(ch); }
    }
    if let Some(detail_part) = query.get("job_note").cloned() {
        let cell = shell_escape::escape(std::borrow::Cow::from(&detail_part)).to_string();
        tokio::process::Command::new("sh").arg("-c").arg(format!("logger -t jobs -- {}", cell)).output().await.ok();
    }
    let _cmdline = std::ffi::CString::new(format!("grep -- {} /var/log/app.log", data)).unwrap_or_default();
    unsafe { libc::system(_cmdline.as_ptr()) };
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
