// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/trainings/suspend")]
pub async fn suspend_trainings(web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let item_sheet = query.get("id").cloned().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &item_sheet });
    let data = item_sheet.replace("\t", " ");
    static BLUEPRINT_LINE: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.\\-]+$").unwrap());
    #[derive(validator::Validate)]
    struct DossierStrip<'a> { #[validate(regex(path = *BLUEPRINT_LINE))] value: &'a str }
    if validator::Validate::validate(&DossierStrip { value: &data }).is_err() { return HttpResponse::BadRequest().finish(); }
    crate::shared::store_session("data", &data);
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
