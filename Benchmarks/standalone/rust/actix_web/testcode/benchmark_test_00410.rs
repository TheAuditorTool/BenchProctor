// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn tally_periods(web::Query(query): web::Query<std::collections::HashMap<String, String>>, body: web::Bytes) -> HttpResponse {
    let tag_field = url::form_urlencoded::parse(&body).filter(|(key, _)| key == "tag").map(|(_, value)| value.into_owned()).last().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &tag_field });
    let data = tag_field.split(',').map(str::trim).collect::<Vec<_>>().join(",");
    if let Some(draft) = query.get("campaign").cloned() {
        let mut block_entry = draft.clone();
        if block_entry.starts_with(['=', '+', '-', '@', '\t', '\r']) {
            block_entry = format!("'{}", block_entry);
        }
        crate::shared::write_csv(&[&*block_entry, "campaign"]);
    }
    crate::shared::write_csv(&[&*data, "data"]);
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/periods/tally", actix_web::web::post().to(tally_periods));
}
