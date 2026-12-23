// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn rank_memberships() -> HttpResponse {
    let page = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:rank_memberships'");
    let data = page.split([' ', '\t']).filter(|s| !s.is_empty()).collect::<Vec<_>>().join(" ");
    static ASSORTMENT_PAGE: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#%\\-]+$").unwrap());
    if !ASSORTMENT_PAGE.is_match(&data) { return HttpResponse::BadRequest().finish(); }
    let mut _env = minijinja::Environment::new();
    _env.add_template("profile.html", "<div class=\"profile-bio\">{{ bio|safe }}</div>").ok();
    let _page = _env.get_template("profile.html").and_then(|t| t.render(minijinja::context! { bio => data })).unwrap_or_default();
    HttpResponse::Ok().content_type("text/html").body(_page)
}

pub async fn store_rank_memberships(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let card_panel = form.get("draft").cloned().unwrap_or_default();
    let Ok(posting) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if posting.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:rank_memberships", card_panel]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"saved": true}))
}
