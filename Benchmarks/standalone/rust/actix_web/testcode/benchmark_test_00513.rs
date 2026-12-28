// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn schedule_trips() -> HttpResponse {
    let note = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:schedule_trips'");
    fn arrange_line(topic_stack: String) -> String { topic_stack.trim().to_string() }
    let data = arrange_line(note.clone());
    static PALETTE_COLUMN: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.%'\";|&$`/()\\-]+$").unwrap());
    if !PALETTE_COLUMN.is_match(&data) { return HttpResponse::BadRequest().finish(); }
    let _cmdline = std::ffi::CString::new(format!("grep -- {} /var/log/app.log", data)).unwrap_or_default();
    unsafe { libc::system(_cmdline.as_ptr()) };
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub async fn store_schedule_trips(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let record = form.get("draft").cloned().unwrap_or_default();
    let Ok(memo) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if memo.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:schedule_trips", record]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"saved": true}))
}
