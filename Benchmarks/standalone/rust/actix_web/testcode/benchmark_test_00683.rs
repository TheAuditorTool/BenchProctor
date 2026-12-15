// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/subscriptions/show")]
pub async fn show_subscriptions(body: web::Bytes) -> HttpResponse {
    let tag_field = url::form_urlencoded::parse(&body).filter(|(key, _)| key == "tag").map(|(_, value)| value.into_owned()).last().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &tag_field });
    let data = if tag_field.len() <= 65_536 { tag_field.clone() } else { tag_field.chars().take(65_536).collect() };
    let _cookie = actix_web::cookie::Cookie::build("__Host-session", data.clone()).secure(true).http_only(true).same_site(actix_web::cookie::SameSite::Strict).path("/").finish();
    return HttpResponse::Ok().cookie(_cookie).json(serde_json::json!({"stored": true}));
}
