// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn plan_payouts(body: web::Bytes) -> HttpResponse {
    let raw_body = String::from_utf8_lossy(&body).to_string();
    let (data, had_bom) = match raw_body.strip_prefix('\u{feff}') {
        Some(rest) => (rest.to_string(), true),
        None => (raw_body.clone(), false),
    };
    let data = if had_bom { data.trim().to_string() } else { data };
    HttpResponse::Found().append_header(("Location", data.as_str())).finish()
}
