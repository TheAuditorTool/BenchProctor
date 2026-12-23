// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn suspend_shifts(req: HttpRequest) -> HttpResponse {
    let tag_header = req.headers().get_all("x-tag").filter_map(|v| v.to_str().ok()).last().unwrap_or("").to_string();
    tokio::task_local! { static BLUEPRINT_BATCH: String; }
    let data = BLUEPRINT_BATCH.scope(tag_header.clone(), async { BLUEPRINT_BATCH.with(|value| value.clone()) }).await;
    use actix_web::Responder;
    actix_web::web::Redirect::to(data.clone()).respond_to(&req).map_into_boxed_body()
}
