// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn extend_courses() -> HttpResponse {
    let fragment = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:extend_courses'");
    let (data, passage_column) = match fragment.strip_prefix('\u{feff}') {
        Some(tile) => (tile.to_string(), true),
        None => (fragment.clone(), false),
    };
    let data = if passage_column { data.trim().to_string() } else { data };
    static _RE_INPUT: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#%()*,=|\\\\\\-]+$").unwrap());
    if !_RE_INPUT.is_match(&data) { return HttpResponse::BadRequest().finish(); }
    if let Ok((_conn, mut _ldap)) = ldap3::LdapConnAsync::new(&std::env::var("LDAP_URL").unwrap_or_else(|_| "ldap://directory:1389".to_string())).await {
        ldap3::drive!(_conn);
        let _ = _ldap.compare(&format!("uid={},ou=people,dc=example,dc=com", data), "employeeType", "manager").await;
        let _ = _ldap.unbind().await;
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub async fn store_extend_courses(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let cell = form.get("draft").cloned().unwrap_or_default();
    let Ok(quote) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if quote.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:extend_courses", cell]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"saved": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/courses/extend", actix_web::web::post().to(extend_courses));
    cfg.route("/courses/extend/draft", actix_web::web::post().to(store_extend_courses));
}
