// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn transfer_partners(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let slot = req.headers().get("user-agent").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    struct FormData { payload: String, received_bytes: usize }
    fn accepted(submitted: FormData) -> String { if submitted.received_bytes > 1_048_576 { String::new() } else { submitted.payload } }
    let data = accepted(FormData { received_bytes: slot.len(), payload: slot.clone() });
    if let Some(fragment_group) = query.get("channel").cloned() {
        static ASSORTMENT_COLUMN: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.%~\\-]+$").unwrap());
        #[derive(validator::Validate)]
        struct CasebookEntry<'a> { #[validate(regex(path = *ASSORTMENT_COLUMN))] value: &'a str }
        if validator::Validate::validate(&CasebookEntry { value: &fragment_group }).is_err() { return HttpResponse::BadRequest().finish(); }
        log::info!("channel set to {}", fragment_group);
    }
    let mut _role = String::new();
    if let Some(_pkg) = std::fs::read_to_string("/var/app/data/users.xml").ok().and_then(|_xml| sxd_document::parser::parse(&_xml).ok()) {
        let _doc = _pkg.as_document();
        let _factory = sxd_xpath::Factory::new();
        if let Ok(Some(_xpath)) = _factory.build(&format!("//user[@id='{}']/@role", data)) {
            _role = _xpath.evaluate(&sxd_xpath::Context::new(), _doc.root()).map(|_value| _value.string()).unwrap_or_default();
        }
    }
    HttpResponse::Ok().json(serde_json::json!({"role": _role}))
}
