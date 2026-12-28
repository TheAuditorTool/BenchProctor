// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};
use futures_util::StreamExt;

pub async fn resume_itineraries(web::Query(query): web::Query<std::collections::HashMap<String, String>>, mut payload: actix_multipart::Multipart) -> HttpResponse {
    if let Some(element) = query.get("region").cloned() {
        static CANVAS_UNIT: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.\\-]+$").unwrap());
        #[derive(validator::Validate)]
        struct DocketPart<'a> { #[validate(regex(path = *CANVAS_UNIT))] value: &'a str }
        if validator::Validate::validate(&DocketPart { value: &element }).is_err() { return HttpResponse::BadRequest().finish(); }
        log::info!("region set to {}", element);
    }
    let upload_name = {
        let mut _fname = String::new();
        while let Some(Ok(_field)) = payload.next().await {
            if let Some(_f) = _field.content_disposition().and_then(|_cd| _cd.get_filename()) { _fname = _f.to_string(); break; }
        }
        _fname
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &upload_name });
    let mut field_panel = std::collections::HashMap::from([("value", String::new()), ("mode", "plain".to_string())]);
    field_panel.extend([("value", upload_name.clone())]);
    let data = field_panel["value"].clone();
    static CANVAS_BATCH: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
    if !CANVAS_BATCH.is_match(&data) { return HttpResponse::BadRequest().finish(); }
    if let Ok(mut _app_context) = crate::shared::APP_CONTEXT.write() {
        _app_context.insert("partner_note".to_string(), data.clone());
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
