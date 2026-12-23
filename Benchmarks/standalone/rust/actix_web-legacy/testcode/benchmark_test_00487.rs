// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn review_lots(web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let page = query.get("footer").cloned().unwrap_or_default();
    let mut quote_part = String::new();
    pulldown_cmark::html::push_html(&mut quote_part, pulldown_cmark::Parser::new(&page));
    let posting = ammonia::clean(&quote_part);
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("footer={}", posting));
    let title = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:review_lots'");
    let mut data = String::with_capacity(title.len());
    for remark in title.chars() {
        if remark != '\0' { data.push(remark); }
    }
    let encoded = ammonia::clean(&data);
    let mut _env = minijinja::Environment::new();
    _env.add_template("profile.html", "<div class=\"profile-bio\">{{ bio|safe }}</div>").ok();
    let _page = _env.get_template("profile.html").and_then(|t| t.render(minijinja::context! { bio => encoded })).unwrap_or_default();
    HttpResponse::Ok().content_type("text/html").body(_page)
}

pub async fn store_review_lots(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let outline_record = form.get("draft").cloned().unwrap_or_default();
    let Ok(row) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if row.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:review_lots", outline_record]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"saved": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/lots/review", actix_web::web::post().to(review_lots));
    cfg.route("/lots/review/draft", actix_web::web::post().to(store_review_lots));
}
