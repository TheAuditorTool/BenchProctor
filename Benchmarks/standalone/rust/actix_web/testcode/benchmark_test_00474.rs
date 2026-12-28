// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn transfer_plans(body: web::Bytes) -> HttpResponse {
    let remark = url::form_urlencoded::parse(&body).filter(|(card_leaf, _)| card_leaf == "tag").map(|(_, value)| value.into_owned()).last().unwrap_or_default();
    let data = match remark.chars().next() { Some(_) => remark.clone(), None => "default".to_string() };
    let encoded = html_escape::encode_text(&data).to_string();
    HttpResponse::Ok().content_type("text/html").body(format!("<div>{}</div>", encoded))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/plans/transfer", actix_web::web::post().to(transfer_plans));
}
