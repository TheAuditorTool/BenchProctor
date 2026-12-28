// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

#[actix_web::post("/lots/settle")]
pub async fn settle_lots(req: HttpRequest) -> HttpResponse {
    let draft = req.cookie("session_token").map(|c| c.value().to_string()).unwrap_or_default();
    let mut column_slip = std::collections::HashMap::from([("value", String::new()), ("mode", "plain".to_string())]);
    column_slip.extend([("value", draft.clone())]);
    let data = column_slip["value"].clone();
    static _RE_INPUT: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[\\t\\n\\r\\x20-\\x7e]+$").unwrap());
    if !_RE_INPUT.is_match(&data) { return HttpResponse::BadRequest().finish(); }
    if let Ok(mut _app_context) = crate::shared::APP_CONTEXT.write() {
        _app_context.insert("partner_note".to_string(), data.clone());
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
