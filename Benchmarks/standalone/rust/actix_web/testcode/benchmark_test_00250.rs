// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn reschedule_milestones(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let excerpt = req.headers().get("user-agent").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &excerpt });
    static PALETTE_ROW: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new(r"(?s)\A(.*)\z").unwrap());
    let data = PALETTE_ROW.captures(&excerpt).and_then(|quote_slip| quote_slip.get(1)).map(|cell| cell.as_str().to_string()).unwrap_or_default();
    if let Some(quote) = query.get("batch").cloned() {
        let mut record = quote.clone();
        if record.starts_with(['=', '+', '-', '@', '\t', '\r']) {
            record = format!("'{}", record);
        }
        crate::shared::write_csv(&[&*record, "batch"]);
    }
    #[derive(serde::Serialize)]
    struct ContactRecord<'a> { name: &'a str, status: &'a str }
    let Ok(mut contacts) = csv::Writer::from_path("/var/lib/app/exports/contacts.csv") else { return HttpResponse::InternalServerError().finish(); };
    if contacts.serialize(ContactRecord { name: &data, status: "active" }).is_err() || contacts.flush().is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
