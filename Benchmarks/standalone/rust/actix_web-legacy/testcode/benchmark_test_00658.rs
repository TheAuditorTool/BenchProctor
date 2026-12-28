// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

#[actix_web::post("/vehicles/restore")]
pub async fn restore_vehicles(req: HttpRequest) -> HttpResponse {
    let origin_value = req.headers().get("origin").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &origin_value });
    struct CasebookField { payload: String, received_bytes: usize }
    fn resolve_sheet(phrase: CasebookField) -> String { if phrase.received_bytes > 1_048_576 { String::new() } else { phrase.payload } }
    let data = resolve_sheet(CasebookField { received_bytes: origin_value.len(), payload: origin_value.clone() });
    let Ok(callback) = url::Url::parse(&data) else { return HttpResponse::BadRequest().finish(); };
    let Some(callback_host) = callback.host_str() else { return HttpResponse::BadRequest().finish(); };
    if callback_host.len() > 253 { return HttpResponse::BadRequest().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
