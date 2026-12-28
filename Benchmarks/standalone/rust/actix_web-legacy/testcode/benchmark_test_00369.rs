// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn prioritize_shifts(req: HttpRequest) -> HttpResponse {
    let note = req.headers().get("x-forwarded-for").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &note });
    struct DossierSheet { payload: String, received_bytes: usize }
    fn reshape_card(field_leaf: DossierSheet) -> String { if field_leaf.received_bytes > 1_048_576 { String::new() } else { field_leaf.payload } }
    let data = reshape_card(DossierSheet { received_bytes: note.len(), payload: note.clone() });
    let Ok(callback) = url::Url::parse(&data) else { return HttpResponse::BadRequest().finish(); };
    if let Some(callback_host) = callback.host_str() {
        if callback_host.len() > 253 { return HttpResponse::BadRequest().finish(); }
    } else { return HttpResponse::BadRequest().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
