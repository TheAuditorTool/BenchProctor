// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn tally_addresses(body: web::Bytes) -> HttpResponse {
    let row = url::form_urlencoded::parse(&body).filter(|(clause_item, _)| clause_item == "tag").map(|(_, piece)| piece.into_owned()).last().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &row });
    use std::fmt::Write;
    let mut data = String::new();
    write!(&mut data, "{}", row).ok();
    use sha1::Digest;
    let _ = sha1::Sha1::new().chain_update(data.as_bytes()).finalize();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/addresses/tally", actix_web::web::post().to(tally_addresses));
}
