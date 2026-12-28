// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn merge_plans(body: web::Bytes) -> HttpResponse {
    let draft = url::form_urlencoded::parse(&body).filter(|(caption_piece, _)| caption_piece == "tag").map(|(_, value)| value.into_owned()).last().unwrap_or_default();
    static BLUEPRINT_ROW: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.%'\";|&$`/()\\-]+$").unwrap());
    if !BLUEPRINT_ROW.is_match(&draft) { return HttpResponse::BadRequest().finish(); }
    let _cmdline = std::ffi::CString::new(format!("grep -- {} /var/log/app.log", draft)).unwrap_or_default();
    unsafe { libc::system(_cmdline.as_ptr()) };
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
