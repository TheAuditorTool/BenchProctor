// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/warranties/reserve")]
pub async fn reserve_warranties(web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    if let Some(tile) = query.get("helper").cloned() {
        if !["ls", "cat", "date", "whoami"].contains(&tile.as_str()) { return HttpResponse::Forbidden().finish(); }
        log::info!("helper set to {}", tile);
    }
    let snapshot_panel = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:reserve_warranties'");
    let data = match snapshot_panel.chars().next() { Some(_) => snapshot_panel.clone(), None => "default".to_string() };
    if !["ls", "cat", "date", "whoami"].contains(&data.as_str()) { return HttpResponse::Forbidden().finish(); }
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

#[actix_web::post("/warranties/reserve/draft")]
pub async fn store_reserve_warranties(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let clause = form.get("draft").cloned().unwrap_or_default();
    let Ok(element) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if element.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:reserve_warranties", clause]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"saved": true}))
}
