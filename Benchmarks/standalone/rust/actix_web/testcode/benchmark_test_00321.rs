// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn approve_drivers() -> HttpResponse {
    let stored_value = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:approve_drivers'");
    let (data, had_bom) = match stored_value.strip_prefix('\u{feff}') {
        Some(rest) => (rest.to_string(), true),
        None => (stored_value.clone(), false),
    };
    let data = if had_bom { data.trim().to_string() } else { data };
    let mut session_cookie = actix_web::cookie::Cookie::new("__Host-session", urlencoding::encode(&data).into_owned());
    session_cookie.set_path("/");
    session_cookie.set_secure(true);
    session_cookie.set_http_only(true);
    session_cookie.set_same_site(actix_web::cookie::SameSite::Strict);
    return HttpResponse::Ok().cookie(session_cookie).json(serde_json::json!({"stored": true}));
}

pub async fn store_approve_drivers(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let draft = form.get("draft").cloned().unwrap_or_default();
    let Ok(drafts) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if drafts.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:approve_drivers", draft]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"saved": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/drivers/approve", actix_web::web::post().to(approve_drivers));
    cfg.route("/drivers/approve/draft", actix_web::web::post().to(store_approve_drivers));
}
