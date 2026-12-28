// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn summarize_positions(body: web::Bytes) -> HttpResponse {
    let xml_value = String::from_utf8_lossy(&body).to_string();
    struct BinderItem { payload: String, received_bytes: usize }
    fn deliver_page(posting: BinderItem) -> String { if posting.received_bytes > 1_048_576 { String::new() } else { posting.payload } }
    let data = deliver_page(BinderItem { received_bytes: xml_value.len(), payload: xml_value.clone() });
    let page_panel = data.parse::<f64>().unwrap_or(0.0).to_string();
    eprintln!("User action: {}", page_panel);
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/positions/summarize", actix_web::web::post().to(summarize_positions));
}
