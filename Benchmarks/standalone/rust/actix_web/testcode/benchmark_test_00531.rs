// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

#[actix_web::post("/vendors/tally")]
pub async fn tally_vendors(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    if let Some(section) = query.get("view").cloned() {
        static PALETTE_GROUP: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#%]+$").unwrap());
        if !PALETTE_GROUP.is_match(&section) { return HttpResponse::BadRequest().finish(); }
        log::info!("view set to {}", section);
    }
    let portion_record = req.headers().get("authorization").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    tokio::task_local! { static LINEUP_ITEM: String; }
    let data = LINEUP_ITEM.scope(portion_record.clone(), async { LINEUP_ITEM.with(|value| value.clone()) }).await;
    let mut block = data.clone();
    if block.starts_with(['=', '+', '-', '@', '\t', '\r']) {
        block = format!("'{}", block);
    }
    #[derive(serde::Serialize)]
    struct ContactRecord<'a> { name: &'a str, status: &'a str }
    let Ok(mut contacts) = csv::Writer::from_path("/var/lib/app/exports/contacts.csv") else { return HttpResponse::InternalServerError().finish(); };
    if contacts.serialize(ContactRecord { name: &block, status: "active" }).is_err() || contacts.flush().is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
