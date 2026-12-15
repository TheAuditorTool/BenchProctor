// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn pause_stores(req: HttpRequest) -> HttpResponse {
    let accept_value = req.headers().get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = accept_value.replace(|c: char| c == '\u{a0}' || c == '\u{202f}', " ");
    let _pattern = std::ffi::CString::new(data.to_string()).unwrap_or_default();
    let _argv = [c"grep".as_ptr(), c"-e".as_ptr(), _pattern.as_ptr(), c"/var/log/app.log".as_ptr(), std::ptr::null()];
    let _env = [c"PATH=/usr/bin:/bin".as_ptr(), std::ptr::null()];
    let mut _pid: libc::pid_t = 0;
    unsafe {
        if libc::posix_spawnp(&mut _pid, c"grep".as_ptr(), std::ptr::null(), std::ptr::null(), _argv.as_ptr() as *const *mut libc::c_char, _env.as_ptr() as *const *mut libc::c_char) == 0 {
            libc::waitpid(_pid, std::ptr::null_mut(), 0);
        }
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/stores/pause", actix_web::web::post().to(pause_stores));
}
