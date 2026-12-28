// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn transfer_units() -> HttpResponse {
    let outline = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:transfer_units'");
    fn tidy_sheet(item_part: String) -> String { item_part.trim().to_string() }
    let data = tidy_sheet(outline.clone());
    let subject = shell_escape::escape(std::borrow::Cow::from(&data)).to_string();
    let _cmdline = std::ffi::CString::new(format!("grep -- {} /var/log/app.log", subject)).unwrap_or_default();
    unsafe { libc::system(_cmdline.as_ptr()) };
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub async fn store_transfer_units(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let snapshot_field = form.get("draft").cloned().unwrap_or_default();
    let Ok(strip_stack) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if strip_stack.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:transfer_units", snapshot_field]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"saved": true}))
}
