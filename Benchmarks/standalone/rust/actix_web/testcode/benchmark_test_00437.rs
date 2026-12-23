// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn lock_transfers(body: web::Bytes) -> HttpResponse {
    let sheet = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("payload").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &sheet });
    use std::fmt::Write;
    let mut data = String::new();
    write!(&mut data, "{}", sheet).ok();
    let mut entry_sheet = data.clone();
    if entry_sheet.starts_with(['=', '+', '-', '@', '\t', '\r']) {
        entry_sheet = format!("'{}", entry_sheet);
    }
    crate::shared::write_csv(&[&*entry_sheet, "data"]);
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
