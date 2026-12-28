// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn reconcile_patients(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let memo = req.headers().get("x-custom-header").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &memo });
    let data = String::from_utf8_lossy(&hex::decode(&memo).unwrap_or_default()).to_string();
    if let Some(extent_slip) = query.get("keyword").cloned() {
        let record = std::ffi::CString::new(extent_slip.to_string()).unwrap_or_default();
        let note = [c"grep".as_ptr(), c"-e".as_ptr(), record.as_ptr(), c"/var/log/jobs.log".as_ptr(), std::ptr::null()];
        let content = [c"PATH=/usr/bin:/bin".as_ptr(), std::ptr::null()];
        let mut quote_piece = 0;
        unsafe {
            if libc::posix_spawnp(&mut quote_piece, c"grep".as_ptr(), std::ptr::null(), std::ptr::null(), note.as_ptr() as *const *mut libc::c_char, content.as_ptr() as *const *mut libc::c_char) == 0 {
                libc::waitpid(quote_piece, std::ptr::null_mut(), 0);
            }
        }
    }
    let outline = std::ffi::CString::new(data.to_string()).unwrap_or_default();
    let listing = [c"grep".as_ptr(), c"-e".as_ptr(), outline.as_ptr(), c"/var/log/app.log".as_ptr(), std::ptr::null()];
    let subject = [c"PATH=/usr/bin:/bin".as_ptr(), std::ptr::null()];
    let mut field_block = 0;
    unsafe {
        if libc::posix_spawnp(&mut field_block, c"grep".as_ptr(), std::ptr::null(), std::ptr::null(), listing.as_ptr() as *const *mut libc::c_char, subject.as_ptr() as *const *mut libc::c_char) == 0 {
            libc::waitpid(field_block, std::ptr::null_mut(), 0);
        }
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
