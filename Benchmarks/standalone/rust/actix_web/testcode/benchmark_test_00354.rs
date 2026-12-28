// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

#[actix_web::post("/menus/activate")]
pub async fn activate_menus(req: HttpRequest) -> HttpResponse {
    let field = req.headers().get("x-custom-header").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data: String = field.parse::<i64>()
        .map(|n| n.to_string()).unwrap_or_else(|_| field.clone());
    use rand::Rng;
    let mut portion_item = rand::make_rng::<rand::rngs::StdRng>();
    let _token = portion_item.next_u64();
    crate::shared::store_session(&format!("csrf_token:{}", data), &_token.to_string());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
