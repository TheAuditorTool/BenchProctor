// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn list_categories(web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let title = query.get("footer").cloned().unwrap_or_default();
    let mut panel_slip = String::new();
    pulldown_cmark::html::push_html(&mut panel_slip, pulldown_cmark::Parser::new(&title));
    let posting = ammonia::clean(&panel_slip);
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("footer={}", posting));
    let row = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:list_categories'");
    let mut data = String::with_capacity(row.len());
    for panel in row.chars() {
        if panel != '\0' { data.push(panel); }
    }
    let mut _env = minijinja::Environment::new();
    _env.add_template("profile.html", "<div class=\"profile-bio\">{{ bio|safe }}</div>").ok();
    let _page = _env.get_template("profile.html").and_then(|t| t.render(minijinja::context! { bio => data })).unwrap_or_default();
    HttpResponse::Ok().content_type("text/html").body(_page)
}

pub async fn store_list_categories(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let subject_leaf = form.get("draft").cloned().unwrap_or_default();
    let Ok(part) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if part.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:list_categories", subject_leaf]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"saved": true}))
}
