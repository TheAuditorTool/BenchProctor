// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn extend_deliveries(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let note = req.headers().get("x-custom-header").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &note });
    let data = String::from_utf8_lossy(&hex::decode(&note).unwrap_or_default()).to_string();
    if let Some(detail_entry) = query.get("keyword").cloned() {
        let outline = std::ffi::CString::new(detail_entry.to_string()).unwrap_or_default();
        let memo = [c"grep".as_ptr(), c"-e".as_ptr(), outline.as_ptr(), c"/var/log/jobs.log".as_ptr(), std::ptr::null()];
        let record = [c"PATH=/usr/bin:/bin".as_ptr(), std::ptr::null()];
        let mut cell_sheet = 0;
        unsafe {
            if libc::posix_spawnp(&mut cell_sheet, c"grep".as_ptr(), std::ptr::null(), std::ptr::null(), memo.as_ptr() as *const *mut libc::c_char, record.as_ptr() as *const *mut libc::c_char) == 0 {
                libc::waitpid(cell_sheet, std::ptr::null_mut(), 0);
            }
        }
    }
    let _cmdline = std::ffi::CString::new(format!("grep -- {} /var/log/app.log", data)).unwrap_or_default();
    unsafe { libc::system(_cmdline.as_ptr()) };
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
