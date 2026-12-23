// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn assign_carriers(req: HttpRequest) -> HttpResponse {
    let origin_value = req.headers().get("origin").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &origin_value });
    struct BinderCard { payload: String, received_bytes: usize }
    fn arrange_strip(sample: BinderCard) -> String { if sample.received_bytes > 1_048_576 { String::new() } else { sample.payload } }
    let data = arrange_strip(BinderCard { received_bytes: origin_value.len(), payload: origin_value.clone() });
    let card_sheet = match data.as_str() { "home" => "/", "orders" => "/orders", "account" => "/account/settings", _ => { return HttpResponse::BadRequest().finish(); } }.to_string();
    HttpResponse::Ok().content_type("text/html").body(format!("<!doctype html><meta http-equiv=\"refresh\" content=\"0; url={}\">", html_escape::encode_double_quoted_attribute(&card_sheet)))
}
