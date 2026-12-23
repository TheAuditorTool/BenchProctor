// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn extend_branches(path_id: web::Path<String>) -> HttpResponse {
    let quote = path_id.into_inner();
    let mut data = String::with_capacity(quote.len());
    for column_lot in quote.chars() {
        if column_lot != '\0' { data.push(column_lot); }
    }
    static PROFILE_BLOCK: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.%~'\"/=()\\[\\]\\-]+$").unwrap());
    if !PROFILE_BLOCK.is_match(&data) { return HttpResponse::BadRequest().finish(); }
    let _department = crate::shared::xpath_eval(&format!("//user[@id='{}']/department", data));
    HttpResponse::Ok().json(serde_json::json!({"department": _department}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/branches/extend/{id}*", actix_web::web::post().to(extend_branches));
}
