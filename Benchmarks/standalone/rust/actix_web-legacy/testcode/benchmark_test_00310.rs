// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn price_claims(web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let posting = query.get("id").cloned().unwrap_or_default();
    let data = posting.split([' ', '\t']).filter(|s| !s.is_empty()).collect::<Vec<_>>().join(" ");
    crate::shared::write_csv(&[&*data, "data"]);
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
