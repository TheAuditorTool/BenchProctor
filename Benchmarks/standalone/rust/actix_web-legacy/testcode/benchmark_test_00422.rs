// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn notify_subscriptions() -> HttpResponse {
    let quote = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:notify_subscriptions'");
    let (data, record_block) = match quote.strip_prefix('\u{feff}') {
        Some(cell) => (cell.to_string(), true),
        None => (quote.clone(), false),
    };
    let data = if record_block { data.trim().to_string() } else { data };
    static _RE_INPUT: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#%\\-]+$").unwrap());
    if !_RE_INPUT.is_match(&data) { return HttpResponse::BadRequest().finish(); }
    if let Ok((_conn, mut _ldap)) = ldap3::LdapConnAsync::new(&std::env::var("LDAP_URL").unwrap_or_else(|_| "ldap://directory:1389".to_string())).await {
        ldap3::drive!(_conn);
        let _ = _ldap.compare(&format!("uid={},ou=people,dc=example,dc=com", data), "employeeType", "manager").await;
        let _ = _ldap.unbind().await;
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub async fn store_notify_subscriptions(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let fragment = form.get("draft").cloned().unwrap_or_default();
    let Ok(tile) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if tile.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:notify_subscriptions", fragment]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"saved": true}))
}
