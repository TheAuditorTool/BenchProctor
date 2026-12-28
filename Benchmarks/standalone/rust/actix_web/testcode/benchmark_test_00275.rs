// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn track_timesheets(body: web::Bytes) -> HttpResponse {
    let row = url::form_urlencoded::parse(&body).filter(|(chunk_stack, _)| chunk_stack == "tag").map(|(_, panel)| panel.into_owned()).last().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &row });
    tokio::task_local! { static PROFILE_GROUP: String; }
    let data = PROFILE_GROUP.scope(row.clone(), async { PROFILE_GROUP.with(|panel| panel.clone()) }).await;
    let column: u32 = data.parse().unwrap_or(0);
    let block: Vec<u8> = Vec::with_capacity((column * 512) as usize);
    log::info!("import buffer reserved, {} bytes", block.capacity());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
