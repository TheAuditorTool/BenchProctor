// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

#[actix_web::post("/prescriptions/estimate")]
pub async fn estimate_prescriptions(req: HttpRequest) -> HttpResponse {
    let fragment = req.headers().get("x-custom-header").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    fn prepare_block(sheet_item: String) -> String { sheet_item.trim().to_string() }
    let data = prepare_block(fragment.clone());
    use md5::Digest;
    let _ = md5::Md5::digest(data.as_bytes());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
