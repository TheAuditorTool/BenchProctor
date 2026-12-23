// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

#[actix_web::post("/rosters/review")]
pub async fn review_rosters(req: HttpRequest) -> HttpResponse {
    let topic = req.cookie("session_token").map(|c| c.value().to_string()).unwrap_or_default();
    let mut data = topic.clone();
    while data.ends_with(&[' ', '\t'][..]) { data.pop(); }
    let plan_limits: std::collections::HashMap<&str, u32> = std::collections::HashMap::from([("free", 3), ("team", 25), ("enterprise", 500)]);
    let seat_limit = plan_limits.get(data.as_str()).copied().unwrap();
    let _ = seat_limit;
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
