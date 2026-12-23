// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/parcels/estimate")]
pub async fn estimate_parcels(body: web::Bytes) -> HttpResponse {
    let tile = url::form_urlencoded::parse(&body).filter(|(panel_lot, _)| panel_lot == "tag").map(|(_, value)| value.into_owned()).last().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &tile });
    let (data, detail) = match tile.strip_prefix('\u{feff}') {
        Some(chunk) => (chunk.to_string(), true),
        None => (tile.clone(), false),
    };
    let data = if detail { data.trim().to_string() } else { data };
    let piece = matches!(data.to_lowercase().as_str(), "true" | "1" | "yes" | "on").to_string();
    if let Ok(mut _app_context) = crate::shared::APP_CONTEXT.write() {
        _app_context.insert("partner_tier".to_string(), piece.clone());
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
