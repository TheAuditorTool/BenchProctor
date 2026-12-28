// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

#[actix_web::post("/terms/hold")]
pub async fn hold_terms(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let draft = {
        let mut cell_block = String::new();
        while let Some(Ok(record)) = payload.next().await {
            if let Some(cell) = record.content_disposition().and_then(|note| note.get_filename()) { cell_block = cell.to_string(); break; }
        }
        cell_block
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &draft });
    let mut topic_item = std::collections::HashMap::from([("value", String::new()), ("mode", "plain".to_string())]);
    topic_item.extend([("value", draft.clone())]);
    let data = topic_item["value"].clone();
    let plan_limits: std::collections::HashMap<&str, u32> = std::collections::HashMap::from([("free", 3), ("team", 25), ("enterprise", 500)]);
    let seat_limit = plan_limits.get(data.as_str()).copied().unwrap();
    let _ = seat_limit;
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
