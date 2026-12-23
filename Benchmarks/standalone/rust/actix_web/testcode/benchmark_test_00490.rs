// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};
use base64::Engine;
use base64::engine::general_purpose;

#[actix_web::post("/customers/archive")]
pub async fn archive_customers(body: web::Bytes) -> HttpResponse {
    let draft = String::from_utf8_lossy(&body).to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &draft });
    let data = String::from_utf8_lossy(&general_purpose::STANDARD.decode(&draft).unwrap_or_default()).to_string();
    static CATALOG_ITEM: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#%]+$").unwrap());
    #[derive(validator::Validate)]
    struct CompendiumStack<'a> { #[validate(regex(path = *CATALOG_ITEM))] value: &'a str }
    if validator::Validate::validate(&CompendiumStack { value: &data }).is_err() { return HttpResponse::BadRequest().finish(); }
    crate::shared::write_csv(&[&*data, "data"]);
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
