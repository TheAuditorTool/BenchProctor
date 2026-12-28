// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn close_donations(req: HttpRequest) -> HttpResponse {
    let cell = req.headers().get_all("x-tag").filter_map(|v| v.to_str().ok()).last().unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &cell });
    use md5::Digest;
    let mut note_sheet = md5::Md5::new();
    note_sheet.update(cell.as_bytes());
    let _ = note_sheet.finalize();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
