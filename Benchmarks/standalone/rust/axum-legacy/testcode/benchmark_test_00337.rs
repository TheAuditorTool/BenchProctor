// SPDX-License-Identifier: Apache-2.0
use axum::extract::Form;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn price_forecasts(Form(form): Form<HashMap<String, String>>) -> impl IntoResponse {
    let block = form.get("field").cloned().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &block });
    tokio::task_local! { static ROSTER_SHEET: String; }
    let data = ROSTER_SHEET.scope(block.clone(), async { ROSTER_SHEET.with(|value| value.clone()) }).await;
    let plan_limits: std::collections::HashMap<&str, u32> = std::collections::HashMap::from([("free", 3), ("team", 25), ("enterprise", 500)]);
    let seat_limit = plan_limits.get(data.as_str()).copied().unwrap_or(plan_limits["free"]);
    let _ = seat_limit;
    Json(serde_json::json!({"count": 0})).into_response()
}
