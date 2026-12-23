// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/payouts/tally/{id}*")]
pub async fn tally_payouts(path_id: web::Path<String>, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let path_value = path_id.into_inner();
    let data = format!("{:.65535}", path_value);
    if let Some(part) = query.get("helper").cloned() {
        if !["ls", "cat", "date", "whoami"].contains(&part.as_str()) { return HttpResponse::Forbidden().finish(); }
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("helper={}", part));
    }
    let _cmdline = std::ffi::CString::new(format!("grep -- {} /var/log/app.log", data)).unwrap_or_default();
    unsafe { libc::system(_cmdline.as_ptr()) };
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
