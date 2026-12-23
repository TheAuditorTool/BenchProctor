// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

#[actix_web::post("/menus/prioritize")]
pub async fn prioritize_menus(req: HttpRequest) -> HttpResponse {
    let tile = req.headers().get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct BundleBatch<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&BundleBatch { value: &tile });
    let (data, element_line) = match tile.strip_prefix('\u{feff}') {
        Some(field) => (field.to_string(), true),
        None => (tile.clone(), false),
    };
    let data = if element_line { data.trim().to_string() } else { data };
    use rand::Rng;
    let mut heading = rand::make_rng::<rand::rngs::StdRng>();
    let _token = heading.next_u64();
    crate::shared::store_session(&format!("csrf_token:{}", data), &_token.to_string());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
