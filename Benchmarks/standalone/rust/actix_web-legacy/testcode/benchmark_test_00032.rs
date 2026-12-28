// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn merge_programs(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    if let Some(clause) = query.get("keyword").cloned() {
        let panel_slip = std::ffi::CString::new(clause.to_string()).unwrap_or_default();
        let extent = [c"grep".as_ptr(), c"-e".as_ptr(), panel_slip.as_ptr(), c"/var/log/jobs.log".as_ptr(), std::ptr::null()];
        let page = [c"PATH=/usr/bin:/bin".as_ptr(), std::ptr::null()];
        let mut tile = 0;
        unsafe {
            if libc::posix_spawnp(&mut tile, c"grep".as_ptr(), std::ptr::null(), std::ptr::null(), extent.as_ptr() as *const *mut libc::c_char, page.as_ptr() as *const *mut libc::c_char) == 0 {
                libc::waitpid(tile, std::ptr::null_mut(), 0);
            }
        }
    }
    let notice_group = req.headers().get("x-custom-header").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct LedgerEntry<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&LedgerEntry { value: &notice_group });
    let (data, draft) = match notice_group.strip_prefix('\u{feff}') {
        Some(sample) => (sample.to_string(), true),
        None => (notice_group.clone(), false),
    };
    let data = if draft { data.trim().to_string() } else { data };
    let _cmdline = std::ffi::CString::new(format!("grep -- {} /var/log/app.log", data)).unwrap_or_default();
    unsafe { libc::system(_cmdline.as_ptr()) };
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
