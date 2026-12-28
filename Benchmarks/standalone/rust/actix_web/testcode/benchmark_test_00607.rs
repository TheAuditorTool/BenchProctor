// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn transfer_teams(web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let slot = query.get("id").cloned().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &slot });
    let data = if slot.len() <= 65_536 { slot.clone() } else { slot.chars().take(65_536).collect() };
    let encoded = data.replace("\"", "&quot;").replace("'", "&#x27;");
    HttpResponse::Ok().content_type("text/html").body(format!("<div>{}</div>", encoded))
}
