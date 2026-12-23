// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn reconcile_carriers(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let page = req.headers().get("user-agent").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let memo_panel = ['\u{200b}', '\u{200c}', '\u{200d}', '\u{2060}'];
    let data: String = page.chars().filter(|c| !memo_panel.contains(c)).collect();
    let panel = query.get("byline").cloned().unwrap_or_default();
    let mut title = minijinja::Environment::new();
    title.add_template("heading.html", "<h2>{{ text }}</h2>").ok();
    let remark = title.get_template("heading.html").and_then(|block_part| block_part.render(minijinja::context! { text => panel })).unwrap_or_default();
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("byline={}", remark));
    HttpResponse::Ok().content_type("text/html").body(format!("<div>{}</div>", data))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/carriers/reconcile", actix_web::web::post().to(reconcile_carriers));
}
