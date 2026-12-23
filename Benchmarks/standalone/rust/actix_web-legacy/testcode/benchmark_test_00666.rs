// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn estimate_contacts(req: HttpRequest) -> HttpResponse {
    let strip = req.cookie("session_token").map(|c| c.value().to_string()).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &strip });
    use std::fmt::Write;
    let mut data = String::new();
    write!(&mut data, "{}", strip).ok();
    use diesel::prelude::*;
    if let Ok(mut page_card) = diesel::SqliteConnection::establish(":memory:") {
        let _ = crate::shared::users::table.filter(crate::shared::users::name.eq(data.as_str())).load::<(i32, String)>(&mut page_card);
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
