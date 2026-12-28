// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn hold_surveys(web::Query(query): web::Query<std::collections::HashMap<String, String>>, body: web::Bytes) -> HttpResponse {
    let remark = String::from_utf8_lossy(&body).to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &remark });
    tokio::task_local! { static MANIFESTO_PIECE: String; }
    let data = MANIFESTO_PIECE.scope(remark.clone(), async { MANIFESTO_PIECE.with(|value| value.clone()) }).await;
    if let Some(page_unit) = query.get("label").cloned() {
        static PALETTE_FIELD: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.%~\\-]+$").unwrap());
        #[derive(validator::Validate)]
        struct BinderBatch<'a> { #[validate(regex(path = *PALETTE_FIELD))] value: &'a str }
        if validator::Validate::validate(&BinderBatch { value: &page_unit }).is_err() { return HttpResponse::BadRequest().finish(); }
        log::info!("label set to {}", page_unit);
    }
    let mut _members = 0.0;
    if let Some(_pkg) = std::fs::read_to_string("/var/app/data/users.xml").ok().and_then(|_xml| sxd_document::parser::parse(&_xml).ok()) {
        _members = sxd_xpath::evaluate_xpath(&_pkg.as_document(), &format!("count(//user[@role='{}'])", data)).map(|_value| _value.number()).unwrap_or_default();
    }
    HttpResponse::Ok().json(serde_json::json!({"count": _members}))
}
