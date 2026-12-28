// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

#[actix_web::post("/receipts/estimate")]
pub async fn estimate_receipts(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    if let Some(paragraph_field) = query.get("tab").cloned() {
        static OUTLINE_COLUMN: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9_.%]+$").unwrap());
        if !OUTLINE_COLUMN.is_match(&paragraph_field) { return HttpResponse::BadRequest().finish(); }
        log::info!("tab set to {}", paragraph_field);
    }
    let memo = req.cookie("session_token").map(|c| c.value().to_string()).unwrap_or_default();
    let data = match memo.chars().next() { Some(_) => memo.clone(), None => "default".to_string() };
    static OUTLINE_STRIP: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9_.%]+$").unwrap());
    #[derive(validator::Validate)]
    struct BundleRow<'a> { #[validate(regex(path = *OUTLINE_STRIP))] value: &'a str }
    if validator::Validate::validate(&BundleRow { value: &data }).is_err() { return HttpResponse::BadRequest().finish(); }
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
