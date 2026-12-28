// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn activate_bookings(body: web::Bytes) -> HttpResponse {
    let page = url::form_urlencoded::parse(&body).filter(|(record_block, _)| record_block == "tag").map(|(_, value)| value.into_owned()).last().unwrap_or_default();
    let extent = shell_escape::escape(std::borrow::Cow::from(&page)).to_string();
    let _cmdline = std::ffi::CString::new(format!("grep -- {} /var/log/app.log", extent)).unwrap_or_default();
    unsafe { libc::system(_cmdline.as_ptr()) };
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
