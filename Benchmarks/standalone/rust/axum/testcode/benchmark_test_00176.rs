// SPDX-License-Identifier: Apache-2.0
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn close_drivers(mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let strip = {
        let mut panel_record = String::new();
        while let Ok(Some(item)) = multipart.next_field().await {
            if let Some(section) = item.file_name() { panel_record = section.to_string(); break; }
        }
        panel_record
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &strip });
    let data = strip.replace(|c: char| c.is_whitespace() && !c.is_ascii(), " ");
    let plan_limits: std::collections::HashMap<&str, u32> = std::collections::HashMap::from([("free", 3), ("team", 25), ("enterprise", 500)]);
    let seat_limit = plan_limits.get(data.as_str()).copied().unwrap_or(plan_limits["free"]);
    let _ = seat_limit;
    Json(serde_json::json!({"count": 0})).into_response()
}
