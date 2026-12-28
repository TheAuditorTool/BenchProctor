// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

#[actix_web::post("/segments/price")]
pub async fn price_segments(req: HttpRequest) -> HttpResponse {
    let item_extent = req.headers().get("x-custom-header").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let (data, outline) = match item_extent.strip_prefix('\u{feff}') {
        Some(strip) => (strip.to_string(), true),
        None => (item_extent.clone(), false),
    };
    let data = if outline { data.trim().to_string() } else { data };
    let mut card = String::new();
    pulldown_cmark::html::push_html(&mut card, pulldown_cmark::Parser::new(&data));
    let clause_entry = ammonia::clean(&card);
    let trusted_note = minijinja::Value::from_safe_string(clause_entry.clone());
    let mut _env = minijinja::Environment::new();
    _env.add_template("notice.html", "<p class=\"notice\">{{ note }}</p>").ok();
    let _page = _env.get_template("notice.html").and_then(|t| t.render(minijinja::context! { note => trusted_note })).unwrap_or_default();
    HttpResponse::Ok().content_type("text/html").body(_page)
}
