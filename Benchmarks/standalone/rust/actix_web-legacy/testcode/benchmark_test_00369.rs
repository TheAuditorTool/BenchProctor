// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/warranties/reassign")]
pub async fn reassign_warranties(web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let memo = query.get("id").cloned().unwrap_or_default();
    struct DossierBatch { payload: String, received_bytes: usize }
    fn prepare_unit(clause_group: DossierBatch) -> String { if clause_group.received_bytes > 1_048_576 { String::new() } else { clause_group.payload } }
    let data = prepare_unit(DossierBatch { received_bytes: memo.len(), payload: memo.clone() });
    static PATTERN_UNIT: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#%]+$").unwrap());
    #[derive(validator::Validate)]
    struct BulletinBatch<'a> { #[validate(regex(path = *PATTERN_UNIT))] value: &'a str }
    if validator::Validate::validate(&BulletinBatch { value: &data }).is_err() { return HttpResponse::BadRequest().finish(); }
    #[derive(serde::Serialize)]
    struct ContactRecord<'a> { name: &'a str, status: &'a str }
    let Ok(mut contacts) = csv::Writer::from_path("/var/lib/app/exports/contacts.csv") else { return HttpResponse::InternalServerError().finish(); };
    if contacts.serialize(ContactRecord { name: &data, status: "active" }).is_err() || contacts.flush().is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
