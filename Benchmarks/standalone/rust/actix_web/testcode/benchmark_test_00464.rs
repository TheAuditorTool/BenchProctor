// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn summarize_benefits(path_id: web::Path<String>, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    if let Some(segment) = query.get("label").cloned() {
        static PROFILE_COLUMN: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#%]+$").unwrap());
        #[derive(validator::Validate)]
        struct BinderField<'a> { #[validate(regex(path = *PROFILE_COLUMN))] value: &'a str }
        if validator::Validate::validate(&BinderField { value: &segment }).is_err() { return HttpResponse::BadRequest().finish(); }
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("label={}", segment));
    }
    let detail_entry = path_id.into_inner();
    let data = match detail_entry.chars().next() { Some(_) => detail_entry.clone(), None => "default".to_string() };
    static CATALOG_UNIT: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#%]+$").unwrap());
    #[derive(validator::Validate)]
    struct CompendiumLeaf<'a> { #[validate(regex(path = *CATALOG_UNIT))] value: &'a str }
    if validator::Validate::validate(&CompendiumLeaf { value: &data }).is_err() { return HttpResponse::BadRequest().finish(); }
    crate::shared::write_csv(&[&*data, "data"]);
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/benefits/summarize/{id}*", actix_web::web::post().to(summarize_benefits));
}
