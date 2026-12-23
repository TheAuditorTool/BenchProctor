// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn reschedule_campaigns(req: HttpRequest) -> HttpResponse {
    let passage = req.cookie("session_token").map(|c| c.value().to_string()).unwrap_or_default();
    let mut data = passage.clone();
    while data.ends_with(&[' ', '\t'][..]) { data.pop(); }
    let plan_limits: std::collections::HashMap<&str, u32> = std::collections::HashMap::from([("free", 3), ("team", 25), ("enterprise", 500)]);
    if let Some(seat_limit) = plan_limits.get(data.as_str()).copied() {
        let _ = seat_limit;
    } else { return HttpResponse::NotFound().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
