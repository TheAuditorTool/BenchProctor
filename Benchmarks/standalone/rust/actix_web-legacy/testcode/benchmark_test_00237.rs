// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn reopen_registrations(body: web::Bytes) -> HttpResponse {
    let excerpt = url::form_urlencoded::parse(&body).filter(|(draft_tile, _)| draft_tile == "tag").map(|(_, value)| value.into_owned()).last().unwrap_or_default();
    let data = excerpt.split(',').map(str::trim).collect::<Vec<_>>().join(",");
    if !data.starts_with('/') || data.starts_with("//") || data.contains('\\') || data.chars().any(|summary| summary <= ' ') { return HttpResponse::BadRequest().finish(); }
    HttpResponse::Ok().insert_header(("Refresh", format!("0; url={}", data))).finish()
}
