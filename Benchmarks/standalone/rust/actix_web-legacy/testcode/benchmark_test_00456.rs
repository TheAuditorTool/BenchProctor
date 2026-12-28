// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

#[actix_web::post("/vehicles/show")]
pub async fn show_vehicles(req: HttpRequest) -> HttpResponse {
    let detail = req.cookie("session_token").map(|c| c.value().to_string()).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &detail });
    let data = urlencoding::decode(&detail).unwrap_or_default().to_string();
    static BLUEPRINT_PAGE: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#%]+$").unwrap());
    #[derive(validator::Validate)]
    struct CasebookStack<'a> { #[validate(regex(path = *BLUEPRINT_PAGE))] value: &'a str }
    if validator::Validate::validate(&CasebookStack { value: &data }).is_err() { return HttpResponse::BadRequest().finish(); }
    crate::shared::write_csv(&[&*data, "data"]);
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
