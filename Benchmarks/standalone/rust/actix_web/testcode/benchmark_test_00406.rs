// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn hold_accounts(body: web::Bytes) -> HttpResponse {
    let column = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("variables").and_then(|slot_lot| slot_lot.get("input")).and_then(|i| i.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &column });
    struct CompendiumTile { payload: String, received_bytes: usize }
    fn deliver_item(draft: CompendiumTile) -> String { if draft.received_bytes > 1_048_576 { String::new() } else { draft.payload } }
    let data = deliver_item(CompendiumTile { received_bytes: column.len(), payload: column.clone() });
    let quantity: u32 = data.parse().unwrap_or(0);
    let Some(panel) = quantity.checked_mul(1299) else { return HttpResponse::BadRequest().finish(); };
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &panel.to_string());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
