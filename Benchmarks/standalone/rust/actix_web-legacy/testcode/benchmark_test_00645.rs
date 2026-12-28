// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/coupons/reassign")]
pub async fn reassign_coupons(body: web::Bytes) -> HttpResponse {
    let text = url::form_urlencoded::parse(&body).filter(|(topic_item, _)| topic_item == "tag").map(|(_, value)| value.into_owned()).last().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &text });
    let card = std::collections::HashMap::from([("value", text.clone())]);
    let data = card.get("value").cloned().unwrap_or_default();
    let quantity: u32 = data.parse().unwrap_or(0);
    let Some(total_cents) = quantity.checked_mul(1299) else { return HttpResponse::BadRequest().finish(); };
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &total_cents.to_string());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
