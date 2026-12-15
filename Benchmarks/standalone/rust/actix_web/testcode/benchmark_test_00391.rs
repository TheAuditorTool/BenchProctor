// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn unlock_addresses(body: web::Bytes) -> HttpResponse {
    let tag_field = url::form_urlencoded::parse(&body).filter(|(key, _)| key == "tag").map(|(_, value)| value.into_owned()).last().unwrap_or_default();
    let (data, had_bom) = match tag_field.strip_prefix('\u{feff}') {
        Some(rest) => (rest.to_string(), true),
        None => (tag_field.clone(), false),
    };
    let data = if had_bom { data.trim().to_string() } else { data };
    let _token = fastrand::u64(..);
    crate::shared::store_session(&format!("csrf_token:{}", data), &_token.to_string());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
