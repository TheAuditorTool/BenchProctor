// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn show_inspections(web::Query(query): web::Query<std::collections::HashMap<String, String>>, web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let quote_stack = form.get("field").cloned().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &quote_stack });
    struct LeafletExtent { payload: String, received_bytes: usize }
    fn unfold_field(posting: LeafletExtent) -> String { if posting.received_bytes > 1_048_576 { String::new() } else { posting.payload } }
    let data = unfold_field(LeafletExtent { received_bytes: quote_stack.len(), payload: quote_stack.clone() });
    if let Some(notice) = query.get("channel").cloned() {
        static CATALOG_SHEET: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.%\\-]+$").unwrap());
        #[derive(validator::Validate)]
        struct BinderGroup<'a> { #[validate(regex(path = *CATALOG_SHEET))] value: &'a str }
        if validator::Validate::validate(&BinderGroup { value: &notice }).is_err() { return HttpResponse::BadRequest().finish(); }
        log::info!("channel set to {}", notice);
    }
    static PROFILE_RECORD: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.%\\-]+$").unwrap());
    #[derive(validator::Validate)]
    struct LeafletPart<'a> { #[validate(regex(path = *PROFILE_RECORD))] value: &'a str }
    if validator::Validate::validate(&LeafletPart { value: &data }).is_err() { return HttpResponse::BadRequest().finish(); }
    use std::io::Write as _;
    if std::io::stderr().write_all(format!("user action: {}\n", data).as_bytes()).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/inspections/show", actix_web::web::post().to(show_inspections));
}
