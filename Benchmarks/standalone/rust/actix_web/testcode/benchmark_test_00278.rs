// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn prioritize_promotions(body: web::Bytes) -> HttpResponse {
    let snapshot = url::form_urlencoded::parse(&body).filter(|(slot_column, _)| slot_column == "tag").map(|(_, value)| value.into_owned()).last().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &snapshot });
    let data = snapshot.replace(|c: char| c.is_whitespace() && !c.is_ascii(), " ");
    let element = data.replace("../", "");
    let _ = tokio::fs::read_to_string(format!("/var/app/data/{}", element)).await;
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
