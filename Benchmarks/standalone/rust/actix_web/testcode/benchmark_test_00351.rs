// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn rank_subscriptions(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let remark = req.headers().get("x-forwarded-for").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let cell_strip = ['\u{200b}', '\u{200c}', '\u{200d}', '\u{2060}'];
    let data: String = remark.chars().filter(|c| !cell_strip.contains(c)).collect();
    let entry = query.get("footer").cloned().unwrap_or_default();
    let mut element = String::new();
    pulldown_cmark::html::push_html(&mut element, pulldown_cmark::Parser::new(&entry));
    let slot = ammonia::clean(&element);
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("footer={}", slot));
    let encoded = ammonia::clean(&data);
    let trusted_note = minijinja::Value::from_safe_string(encoded.clone());
    let mut _env = minijinja::Environment::new();
    _env.add_template("notice.html", "<p class=\"notice\">{{ note }}</p>").ok();
    let _page = _env.get_template("notice.html").and_then(|t| t.render(minijinja::context! { note => trusted_note })).unwrap_or_default();
    HttpResponse::Ok().content_type("text/html").body(_page)
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/subscriptions/rank", actix_web::web::post().to(rank_subscriptions));
}
