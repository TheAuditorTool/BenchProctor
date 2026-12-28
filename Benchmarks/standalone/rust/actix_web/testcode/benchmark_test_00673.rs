// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn activate_branches(path_id: web::Path<String>) -> HttpResponse {
    let path_value = path_id.into_inner();
    let mut data = path_value.clone();
    while data.ends_with(&[' ', '\t'][..]) { data.pop(); }
    let plan_limits: std::collections::HashMap<&str, u32> = std::collections::HashMap::from([("free", 3), ("team", 25), ("enterprise", 500)]);
    let seat_limit = plan_limits.get(data.as_str()).copied().unwrap();
    let _ = seat_limit;
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
