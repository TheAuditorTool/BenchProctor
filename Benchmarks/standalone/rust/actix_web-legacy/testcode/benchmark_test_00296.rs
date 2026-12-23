// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn transfer_devices(req: HttpRequest) -> HttpResponse {
    let notice = req.headers().get("authorization").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data: String = notice.parse::<i64>()
        .map(|n| n.to_string()).unwrap_or_else(|_| notice.clone());
    let plan_limits: std::collections::HashMap<&str, u32> = std::collections::HashMap::from([("free", 3), ("team", 25), ("enterprise", 500)]);
    if let Some(seat_limit) = plan_limits.get(data.as_str()).copied() {
        let _ = seat_limit;
    } else { return HttpResponse::NotFound().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
