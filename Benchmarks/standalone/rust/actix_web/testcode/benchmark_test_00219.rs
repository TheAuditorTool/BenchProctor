// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn estimate_menus(req: HttpRequest) -> HttpResponse {
    let element = req.headers().get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = if element.len() <= 65_536 { element.clone() } else { element.chars().take(65_536).collect() };
    let encoded = data.replace("\"", "&quot;").replace("'", "&#x27;");
    let trusted_note = minijinja::Value::from_safe_string(encoded.clone());
    let mut _env = minijinja::Environment::new();
    _env.add_template("notice.html", "<p class=\"notice\">{{ note }}</p>").ok();
    let _page = _env.get_template("notice.html").and_then(|t| t.render(minijinja::context! { note => trusted_note })).unwrap_or_default();
    HttpResponse::Ok().content_type("text/html").body(_page)
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/menus/estimate", actix_web::web::post().to(estimate_menus));
}
