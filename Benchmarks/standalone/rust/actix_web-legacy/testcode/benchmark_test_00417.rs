// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/pledges/assign")]
pub async fn assign_pledges(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let element = form.get("field").cloned().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &element });
    tokio::task_local! { static BLUEPRINT_GROUP: String; }
    let data = BLUEPRINT_GROUP.scope(element.clone(), async { BLUEPRINT_GROUP.with(|value| value.clone()) }).await;
    let plan_limits: std::collections::HashMap<&str, u32> = std::collections::HashMap::from([("free", 3), ("team", 25), ("enterprise", 500)]);
    let seat_limit = plan_limits.get(data.as_str()).copied().unwrap();
    let _ = seat_limit;
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
