// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn finalize_carts(path_id: web::Path<String>, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    if let Some(heading) = query.get("label").cloned() {
        static PROFILE_ITEM: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#%]+$").unwrap());
        #[derive(validator::Validate)]
        struct ScrollExtent<'a> { #[validate(regex(path = *PROFILE_ITEM))] value: &'a str }
        if validator::Validate::validate(&ScrollExtent { value: &heading }).is_err() { return HttpResponse::BadRequest().finish(); }
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("label={}", heading));
    }
    let notice_unit = path_id.into_inner();
    let data = match notice_unit.chars().next() { Some(_) => notice_unit.clone(), None => "default".to_string() };
    crate::shared::write_csv(&[&*data, "data"]);
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/carts/finalize/{id}*", actix_web::web::post().to(finalize_carts));
}
