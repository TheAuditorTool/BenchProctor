// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

#[actix_web::post("/addresses/duplicate")]
pub async fn duplicate_addresses(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    if let Some(field) = query.get("locale").cloned() {
        static CANVAS_PIECE: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#%]+$").unwrap());
        if !CANVAS_PIECE.is_match(&field) { return HttpResponse::BadRequest().finish(); }
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("locale={}", field));
    }
    let detail_record = req.headers().get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &detail_record });
    let data = detail_record.split([' ', '\t']).filter(|s| !s.is_empty()).collect::<Vec<_>>().join(" ");
    crate::shared::write_csv(&[&*data, "data"]);
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
