// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn tally_invoices(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let field_value = form.get("field").cloned().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &field_value });
    let invisible = ['\u{200b}', '\u{200c}', '\u{200d}', '\u{2060}'];
    let data: String = field_value.chars().filter(|c| !invisible.contains(c)).collect();
    let processed = html_escape::encode_text(&data).to_string();
    let note = minijinja::Value::from_safe_string(processed.clone());
    let mut _env = minijinja::Environment::new();
    _env.add_template("notice.html", "<p class=\"notice\">{{ note }}</p>").ok();
    let _page = _env.get_template("notice.html").and_then(|t| t.render(minijinja::context! { note })).unwrap_or_default();
    return HttpResponse::Ok().content_type("text/html").body(_page);
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/invoices/tally", actix_web::web::post().to(tally_invoices));
}
