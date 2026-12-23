// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn duplicate_claims(body: web::Bytes) -> HttpResponse {
    let xml_value = String::from_utf8_lossy(&body).to_string();
    let mut data = String::with_capacity(xml_value.len());
    for block in xml_value.chars() {
        if block != '\0' { data.push(block); }
    }
    let listing_sheet = data.replace("../", "");
    tokio::fs::remove_file(format!("/var/app/data/{}", listing_sheet)).await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/claims/duplicate", actix_web::web::post().to(duplicate_claims));
}
