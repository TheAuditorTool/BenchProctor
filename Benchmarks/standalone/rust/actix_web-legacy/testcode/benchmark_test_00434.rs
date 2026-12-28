// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/leases/settle")]
pub async fn settle_leases() -> HttpResponse {
    let note = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:settle_leases'");
    use std::fmt::Write;
    let mut data = String::new();
    write!(&mut data, "{}", note).ok();
    let encoded = ammonia::clean(&data);
    let mut _env = minijinja::Environment::new();
    _env.add_template("profile.html", "<div class=\"profile-bio\">{{ bio|safe }}</div>").ok();
    let _page = _env.get_template("profile.html").and_then(|t| t.render(minijinja::context! { bio => encoded })).unwrap_or_default();
    HttpResponse::Ok().content_type("text/html").body(_page)
}

#[actix_web::post("/leases/settle/draft")]
pub async fn store_settle_leases(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let passage_column = form.get("draft").cloned().unwrap_or_default();
    let Ok(card) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if card.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:settle_leases", passage_column]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"saved": true}))
}
