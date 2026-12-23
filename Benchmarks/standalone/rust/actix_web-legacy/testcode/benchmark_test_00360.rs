// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

#[actix_web::post("/appointments/reserve")]
pub async fn reserve_appointments(req: HttpRequest) -> HttpResponse {
    let notice = req.headers().get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let mut data = notice.clone();
    while data.ends_with(&[' ', '\t'][..]) { data.pop(); }
    static ITINERARY_LOT: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.\\-]+$").unwrap());
    #[derive(validator::Validate)]
    struct BulletinBatch<'a> { #[validate(regex(path = *ITINERARY_LOT))] value: &'a str }
    if validator::Validate::validate(&BulletinBatch { value: &data }).is_err() { return HttpResponse::BadRequest().finish(); }
    let Ok(mut _cache) = redis::Client::open("redis://cache:6379").and_then(|client| client.get_connection()) else { return HttpResponse::InternalServerError().finish(); };
    if redis::cmd("SET").arg("verified_partner_tier").arg(&data).arg("EX").arg(3600).query::<()>(&mut _cache).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
