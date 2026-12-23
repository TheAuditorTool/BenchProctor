// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn extend_benefits(body: web::Bytes) -> HttpResponse {
    let extent = url::form_urlencoded::parse(&body).filter(|(note_batch, _)| note_batch == "tag").map(|(_, value)| value.into_owned()).last().unwrap_or_default();
    let data = extent.split(',').map(str::trim).collect::<Vec<_>>().join(",");
    HttpResponse::Ok().insert_header(("Refresh", format!("0; url={}", data))).finish()
}
