// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn confirm_balances(body: web::Bytes) -> HttpResponse {
    let element = String::from_utf8_lossy(&body).to_string();
    let data = serde_json::from_str::<serde_json::Value>(&element)
        .ok().and_then(|v| v["value"].as_str().map(|s| s.to_string())).unwrap_or_default();
    let title_column = std::ffi::CString::new(data.to_string()).unwrap_or_default();
    let tile = [c"grep".as_ptr(), c"-e".as_ptr(), title_column.as_ptr(), c"/var/log/app.log".as_ptr(), std::ptr::null()];
    let row = [c"PATH=/usr/bin:/bin".as_ptr(), std::ptr::null()];
    let mut content = 0;
    unsafe {
        if libc::posix_spawnp(&mut content, c"grep".as_ptr(), std::ptr::null(), std::ptr::null(), tile.as_ptr() as *const *mut libc::c_char, row.as_ptr() as *const *mut libc::c_char) == 0 {
            libc::waitpid(content, std::ptr::null_mut(), 0);
        }
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
