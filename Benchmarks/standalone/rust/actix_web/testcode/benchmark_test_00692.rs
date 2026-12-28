// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn tally_listings() -> HttpResponse {
    let memo = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:tally_listings'");
    let (data, note_extent) = match memo.strip_prefix('\u{feff}') {
        Some(note) => (note.to_string(), true),
        None => (memo.clone(), false),
    };
    let data = if note_extent { data.trim().to_string() } else { data };
    static CATALOG_RECORD: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.%'\";|&$`/()\\-]+$").unwrap());
    if !CATALOG_RECORD.is_match(&data) { return HttpResponse::BadRequest().finish(); }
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

pub async fn store_tally_listings(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let outline = form.get("draft").cloned().unwrap_or_default();
    let Ok(subject) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if subject.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:tally_listings", outline]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"saved": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/listings/tally", actix_web::web::post().to(tally_listings));
    cfg.route("/listings/tally/draft", actix_web::web::post().to(store_tally_listings));
}
