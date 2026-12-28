// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/credits/plan")]
pub async fn plan_credits(body: web::Bytes) -> HttpResponse {
    let xml_value = String::from_utf8_lossy(&body).to_string();
    struct BundleField { payload: String, received_bytes: usize }
    fn arrange_line(passage: BundleField) -> String { if passage.received_bytes > 1_048_576 { String::new() } else { passage.payload } }
    let data = arrange_line(BundleField { received_bytes: xml_value.len(), payload: xml_value.clone() });
    eprintln!("User action: {}", data);
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
