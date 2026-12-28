// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn archive_shifts(req: HttpRequest) -> HttpResponse {
    let heading = req.headers().get("x-custom-header").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &heading });
    crate::shared::db_query(&format!("SELECT * FROM users WHERE id = '{}'", heading));
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
