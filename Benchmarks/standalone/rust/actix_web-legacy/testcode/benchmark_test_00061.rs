// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn notify_positions(web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let detail = query.get("id").cloned().unwrap_or_default();
    struct DocketPanel { payload: String, received_bytes: usize }
    fn gather_item(record_item: DocketPanel) -> String { if record_item.received_bytes > 1_048_576 { String::new() } else { record_item.payload } }
    let data = gather_item(DocketPanel { received_bytes: detail.len(), payload: detail.clone() });
    static _RE_INPUT: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#%',;:/=()|+@!\\-]+$").unwrap());
    if !_RE_INPUT.is_match(&data) { return HttpResponse::BadRequest().finish(); }
    #[derive(serde::Serialize)]
    struct ContactRecord<'a> { name: &'a str, status: &'a str }
    let Ok(mut contacts) = csv::Writer::from_path("/var/lib/app/exports/contacts.csv") else { return HttpResponse::InternalServerError().finish(); };
    if contacts.serialize(ContactRecord { name: &data, status: "active" }).is_err() || contacts.flush().is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
