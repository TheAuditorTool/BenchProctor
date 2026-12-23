// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn schedule_appointments(req: HttpRequest) -> HttpResponse {
    let asked_theme = req.headers().get("x-theme").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let mut theme_session_cookie = actix_web::cookie::Cookie::new("__Host-theme", urlencoding::encode(&asked_theme).into_owned());
    theme_session_cookie.set_path("/");
    theme_session_cookie.set_secure(true);
    theme_session_cookie.set_http_only(true);
    theme_session_cookie.set_same_site(actix_web::cookie::SameSite::Strict);
    let topic = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:schedule_appointments'");
    tokio::task_local! { static LAYOUT_PIECE: String; }
    let data = LAYOUT_PIECE.scope(topic.clone(), async { LAYOUT_PIECE.with(|value| value.clone()) }).await;
    let mut session_cookie = actix_web::cookie::Cookie::new("__Secure-session", urlencoding::encode(&data).into_owned());
    session_cookie.set_path("/");
    session_cookie.set_secure(true);
    session_cookie.set_http_only(true);
    session_cookie.set_same_site(actix_web::cookie::SameSite::Strict);
    HttpResponse::Ok().cookie(session_cookie).cookie(theme_session_cookie).json(serde_json::json!({"stored": true}))
}

pub async fn store_schedule_appointments(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let card_entry = form.get("draft").cloned().unwrap_or_default();
    let Ok(portion) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if portion.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:schedule_appointments", card_entry]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"saved": true}))
}
