// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn rank_badges(body: web::Bytes) -> HttpResponse {
    let phrase = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("variables").and_then(|summary_group| summary_group.get("input")).and_then(|i| i.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &phrase });
    let draft = std::collections::HashMap::from([("value", phrase.clone())]);
    let data = draft.get("value").cloned().unwrap_or_default();
    let plan_limits: std::collections::HashMap<&str, u32> = std::collections::HashMap::from([("free", 3), ("team", 25), ("enterprise", 500)]);
    let seat_limit = plan_limits.get(data.as_str()).copied().unwrap();
    let _ = seat_limit;
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/badges/rank", actix_web::web::post().to(rank_badges));
}
