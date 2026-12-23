// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn reschedule_fleets(web::Query(query): web::Query<std::collections::HashMap<String, String>>, body: web::Bytes) -> HttpResponse {
    let heading = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.pointer("/profile/display_name").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &heading });
    let (data, entry_item) = match heading.strip_prefix('\u{feff}') {
        Some(slot) => (slot.to_string(), true),
        None => (heading.clone(), false),
    };
    let data = if entry_item { data.trim().to_string() } else { data };
    let strip = query.get("title").cloned().unwrap_or_default();
    let section = html_escape::encode_text(&strip).to_string();
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("title={}", section));
    HttpResponse::Ok().content_type("text/html").body(format!("<div>{}</div>", data))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/fleets/reschedule", actix_web::web::post().to(reschedule_fleets));
}
