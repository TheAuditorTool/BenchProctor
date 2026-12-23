// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn lock_visits(web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let field = query.get("id").cloned().unwrap_or_default();
    tokio::task_local! { static LAYOUT_SLIP: String; }
    let data = LAYOUT_SLIP.scope(field.clone(), async { LAYOUT_SLIP.with(|paragraph_batch| paragraph_batch.clone()) }).await;
    static LAYOUT_PANEL: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#%]+$").unwrap());
    #[derive(validator::Validate)]
    struct LedgerItem<'a> { #[validate(regex(path = *LAYOUT_PANEL))] value: &'a str }
    if validator::Validate::validate(&LedgerItem { value: &data }).is_err() { return HttpResponse::BadRequest().finish(); }
    crate::shared::write_csv(&[&*data, "data"]);
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
