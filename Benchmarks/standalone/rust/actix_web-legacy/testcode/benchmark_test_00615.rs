// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn show_courses(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let content = form.get("field").cloned().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &content });
    tokio::task_local! { static CANVAS_CARD: String; }
    let data = CANVAS_CARD.scope(content.clone(), async { CANVAS_CARD.with(|value| value.clone()) }).await;
    let plan_limits: std::collections::HashMap<&str, u32> = std::collections::HashMap::from([("free", 3), ("team", 25), ("enterprise", 500)]);
    let seat_limit = plan_limits.get(data.as_str()).copied().unwrap_or(plan_limits["free"]);
    let _ = seat_limit;
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
