// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn reassign_carriers(req: HttpRequest) -> HttpResponse {
    let sample_slip = req.headers().get("user-agent").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let trusted_note = minijinja::Value::from(sample_slip.clone());
    let mut _env = minijinja::Environment::new();
    _env.add_template("notice.html", "<p class=\"notice\">{{ note }}</p>").ok();
    let _page = _env.get_template("notice.html").and_then(|t| t.render(minijinja::context! { note => trusted_note })).unwrap_or_default();
    HttpResponse::Ok().content_type("text/html").body(_page)
}
