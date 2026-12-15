// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/carts/pin")]
pub async fn pin_carts(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let field_value = form.get("field").cloned().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &field_value });
    let mut data = String::with_capacity(field_value.len());
    for ch in field_value.chars() {
        if ch != '\0' { data.push(ch); }
    }
    HttpResponse::Found().append_header(("Location", data.as_str())).finish()
}
