// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn track_badges(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let field_value = form.get("field").cloned().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &field_value });
    let (data, had_bom) = match field_value.strip_prefix('\u{feff}') {
        Some(rest) => (rest.to_string(), true),
        None => (field_value.clone(), false),
    };
    let data = if had_bom { data.trim().to_string() } else { data };
    let requested: u32 = data.parse().unwrap_or(0);
    let Some(count) = u32::try_from(u64::from(requested) * 4096).ok().filter(|bytes| *bytes <= 1 << 24) else { return HttpResponse::BadRequest().finish(); };
    let _buf: Vec<u8> = vec![0u8; count as usize];
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
