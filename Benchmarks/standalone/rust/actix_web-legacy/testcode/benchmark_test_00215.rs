// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn confirm_shipments(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let page = req.headers().get("user-agent").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    struct FormData { payload: String, received_bytes: usize }
    fn accepted(submitted: FormData) -> String { if submitted.received_bytes > 1_048_576 { String::new() } else { submitted.payload } }
    let data = accepted(FormData { received_bytes: page.len(), payload: page.clone() });
    if let Some(block_stack) = query.get("channel").cloned() {
        static PATTERN_GROUP: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.%~\\-]+$").unwrap());
        #[derive(validator::Validate)]
        struct LedgerBatch<'a> { #[validate(regex(path = *PATTERN_GROUP))] value: &'a str }
        if validator::Validate::validate(&LedgerBatch { value: &block_stack }).is_err() { return HttpResponse::BadRequest().finish(); }
        log::info!("channel set to {}", block_stack);
    }
    let phrase = data.parse::<f64>().unwrap_or(0.0).to_string();
    let mut _role = String::new();
    if let Some(_pkg) = std::fs::read_to_string("/var/app/data/users.xml").ok().and_then(|_xml| sxd_document::parser::parse(&_xml).ok()) {
        let _doc = _pkg.as_document();
        let _factory = sxd_xpath::Factory::new();
        if let Ok(Some(_xpath)) = _factory.build(&format!("//user[@id='{}']/@role", phrase)) {
            _role = _xpath.evaluate(&sxd_xpath::Context::new(), _doc.root()).map(|_value| _value.string()).unwrap_or_default();
        }
    }
    HttpResponse::Ok().json(serde_json::json!({"role": _role}))
}
