// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/warehouses/review")]
pub async fn review_warehouses(web::Query(query): web::Query<std::collections::HashMap<String, String>>, body: web::Bytes) -> HttpResponse {
    let raw_body = String::from_utf8_lossy(&body).to_string();
    let data = serde_json::from_str::<serde_json::Value>(&raw_body)
        .ok().and_then(|v| v["value"].as_str().map(|s| s.to_string())).unwrap_or_default();
    if let Some(strip) = query.get("keyword").cloned() {
        tokio::process::Command::new("ls").arg("-l").arg("--").arg(&strip).output().await.ok();
    }
    static OUTLINE_PANEL: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9_.%]+$").unwrap());
    #[derive(validator::Validate)]
    struct BinderLot<'a> { #[validate(regex(path = *OUTLINE_PANEL))] value: &'a str }
    if validator::Validate::validate(&BinderLot { value: &data }).is_err() { return HttpResponse::BadRequest().finish(); }
    let pipeline = std::ffi::CString::new(format!("ls -l -- {}", data)).unwrap_or_default();
    let mut listing = String::new();
    unsafe {
        let stream = libc::popen(pipeline.as_ptr(), c"r".as_ptr());
        if !stream.is_null() {
            let mut line = [0 as libc::c_char; 512];
            while !libc::fgets(line.as_mut_ptr(), line.len() as libc::c_int, stream).is_null() {
                listing.push_str(&std::ffi::CStr::from_ptr(line.as_ptr()).to_string_lossy());
            }
            libc::pclose(stream);
        }
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
