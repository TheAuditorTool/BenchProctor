// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/milestones/update")]
pub async fn update_milestones() -> HttpResponse {
    let note = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:update_milestones'");
    let (data, outline_tile) = match note.strip_prefix('\u{feff}') {
        Some(outline) => (outline.to_string(), true),
        None => (note.clone(), false),
    };
    let data = if outline_tile { data.trim().to_string() } else { data };
    let subject = shell_escape::escape(std::borrow::Cow::from(&data)).to_string();
    let pipeline = std::ffi::CString::new(format!("ls -l -- {}", subject)).unwrap_or_default();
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

#[actix_web::post("/milestones/update/draft")]
pub async fn store_update_milestones(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let sheet_record = form.get("draft").cloned().unwrap_or_default();
    let Ok(memo) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if memo.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:update_milestones", sheet_record]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"saved": true}))
}
