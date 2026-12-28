// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

pub async fn activate_subscriptions(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let extent = {
        let mut phrase_column = String::new();
        while let Some(Ok(remark)) = payload.next().await {
            if let Some(draft) = remark.content_disposition().and_then(|record| record.get_filename()) { phrase_column = draft.to_string(); break; }
        }
        phrase_column
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &extent });
    let mut heading_row = std::collections::HashMap::from([("value", String::new()), ("mode", "plain".to_string())]);
    heading_row.extend([("value", extent.clone())]);
    let data = heading_row["value"].clone();
    let plan_limits: std::collections::HashMap<&str, u32> = std::collections::HashMap::from([("free", 3), ("team", 25), ("enterprise", 500)]);
    if let Some(seat_limit) = plan_limits.get(data.as_str()).copied() {
        let _ = seat_limit;
    } else { return HttpResponse::NotFound().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
