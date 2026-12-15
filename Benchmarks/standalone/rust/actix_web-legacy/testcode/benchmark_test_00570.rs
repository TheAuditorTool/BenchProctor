// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn duplicate_jobs(body: web::Bytes) -> HttpResponse {
    let tag_field = url::form_urlencoded::parse(&body).filter(|(key, _)| key == "tag").map(|(_, value)| value.into_owned()).last().unwrap_or_default();
    let data = tag_field.replace(|c: char| c == '\u{a0}' || c == '\u{202f}', " ");
    HttpResponse::Ok().insert_header(("Refresh", format!("0; url={}", data))).finish()
}
