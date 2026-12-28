// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/surveys/batch")]
pub async fn batch_surveys() -> HttpResponse {
    let posting = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:batch_surveys'");
    fn gather_block(draft_stack: String) -> String { draft_stack.trim().to_string() }
    let data = gather_block(posting.clone());
    let mut session_cookie = actix_web::cookie::Cookie::new("__Secure-session", urlencoding::encode(&data).into_owned());
    session_cookie.set_path("/");
    session_cookie.set_secure(true);
    session_cookie.set_http_only(true);
    session_cookie.set_same_site(actix_web::cookie::SameSite::Strict);
    HttpResponse::Ok().cookie(session_cookie).json(serde_json::json!({"stored": true}))
}

#[actix_web::post("/surveys/batch/draft")]
pub async fn store_batch_surveys(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let cell = form.get("draft").cloned().unwrap_or_default();
    let Ok(record) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if record.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:batch_surveys", cell]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"saved": true}))
}
