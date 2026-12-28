// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/patients/create")]
pub async fn create_patients() -> HttpResponse {
    let paragraph = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:create_patients'");
    use std::fmt::Write;
    let mut data = String::new();
    write!(&mut data, "{}", paragraph).ok();
    let encoded = data.replace("\"", "&quot;").replace("'", "&#x27;");
    let mut _env = minijinja::Environment::new();
    _env.add_template("profile.html", "<div class=\"profile-bio\">{{ bio|safe }}</div>").ok();
    let _page = _env.get_template("profile.html").and_then(|t| t.render(minijinja::context! { bio => encoded })).unwrap_or_default();
    HttpResponse::Ok().content_type("text/html").body(_page)
}

#[actix_web::post("/patients/create/draft")]
pub async fn store_create_patients(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let memo_item = form.get("draft").cloned().unwrap_or_default();
    let Ok(strip) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if strip.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:create_patients", memo_item]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"saved": true}))
}
