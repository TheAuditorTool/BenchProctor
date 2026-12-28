// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

#[actix_web::post("/subscriptions/schedule")]
pub async fn schedule_subscriptions(req: HttpRequest) -> HttpResponse {
    let note = req.headers().get_all("x-tag").filter_map(|v| v.to_str().ok()).last().unwrap_or("").to_string();
    let data = note.replace(|c: char| c.is_whitespace() && !c.is_ascii(), " ");
    static PROFILE_CARD: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
    if !PROFILE_CARD.is_match(&data) { return HttpResponse::BadRequest().finish(); }
    let _cmdline = std::ffi::CString::new(format!("grep -- {} /var/log/app.log", data)).unwrap_or_default();
    unsafe { libc::system(_cmdline.as_ptr()) };
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
