// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn list_plans() -> HttpResponse {
    let title = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:list_plans'");
    let data = title.split([' ', '\t']).filter(|s| !s.is_empty()).collect::<Vec<_>>().join(" ");
    let mut _env = minijinja::Environment::new();
    _env.add_template("profile.html", "<div class=\"profile-bio\">{{ bio|safe }}</div>").ok();
    let _page = _env.get_template("profile.html").and_then(|t| t.render(minijinja::context! { bio => data })).unwrap_or_default();
    HttpResponse::Ok().content_type("text/html").body(_page)
}

pub async fn store_list_plans(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let strip_field = form.get("draft").cloned().unwrap_or_default();
    let Ok(page) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if page.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:list_plans", strip_field]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"saved": true}))
}
