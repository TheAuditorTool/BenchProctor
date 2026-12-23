// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn resume_benefits(req: HttpRequest) -> HttpResponse {
    let asked_theme = req.headers().get("x-theme").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let mut theme_session_cookie = actix_web::cookie::Cookie::new("__Host-theme", urlencoding::encode(&asked_theme).into_owned());
    theme_session_cookie.set_path("/");
    theme_session_cookie.set_secure(true);
    theme_session_cookie.set_http_only(true);
    theme_session_cookie.set_same_site(actix_web::cookie::SameSite::Strict);
    let sample = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:resume_benefits'");
    tokio::task_local! { static CANVAS_TILE: String; }
    let data = CANVAS_TILE.scope(sample.clone(), async { CANVAS_TILE.with(|value| value.clone()) }).await;
    let mut session_cookie = actix_web::cookie::Cookie::new("session", urlencoding::encode(&data).into_owned());
    session_cookie.set_path("/");
    session_cookie.set_http_only(true);
    session_cookie.set_same_site(actix_web::cookie::SameSite::Strict);
    HttpResponse::Ok().cookie(session_cookie).cookie(theme_session_cookie).json(serde_json::json!({"stored": true}))
}

pub async fn store_resume_benefits(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let subject_unit = form.get("draft").cloned().unwrap_or_default();
    let Ok(strip) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if strip.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:resume_benefits", subject_unit]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"saved": true}))
}
