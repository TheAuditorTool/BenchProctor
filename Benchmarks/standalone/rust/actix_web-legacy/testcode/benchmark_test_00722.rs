// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn assign_clinics(web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let user_id = query.get("id").cloned().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &user_id });
    let (data, had_bom) = match user_id.strip_prefix('\u{feff}') {
        Some(rest) => (rest.to_string(), true),
        None => (user_id.clone(), false),
    };
    let data = if had_bom { data.trim().to_string() } else { data };
    let processed = shell_escape::escape(std::borrow::Cow::from(&data)).to_string();
    let _cmdline = std::ffi::CString::new(format!("grep -- {} /var/log/app.log", processed)).unwrap_or_default();
    unsafe { libc::system(_cmdline.as_ptr()) };
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
