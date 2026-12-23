// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn tally_carriers(path_id: web::Path<String>) -> HttpResponse {
    let posting = path_id.into_inner();
    let mut data = String::with_capacity(posting.len());
    for title_piece in posting.chars() {
        if title_piece != '\0' { data.push(title_piece); }
    }
    static CATALOG_COLUMN: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.%~\\-]+$").unwrap());
    #[derive(validator::Validate)]
    struct GazetteLeaf<'a> { #[validate(regex(path = *CATALOG_COLUMN))] value: &'a str }
    if validator::Validate::validate(&GazetteLeaf { value: &data }).is_err() { return HttpResponse::BadRequest().finish(); }
    let _department = crate::shared::xpath_eval(&format!("//user[@id='{}']/department", data));
    HttpResponse::Ok().json(serde_json::json!({"department": _department}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/carriers/tally/{id}*", actix_web::web::post().to(tally_carriers));
}
