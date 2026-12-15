// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn settle_pledges(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let field_value = form.get("field").cloned().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &field_value });
    use std::fmt::Write;
    let mut data = String::new();
    write!(&mut data, "{}", field_value).ok();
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
