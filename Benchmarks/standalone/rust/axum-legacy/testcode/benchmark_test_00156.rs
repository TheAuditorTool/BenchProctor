// SPDX-License-Identifier: Apache-2.0
use axum::response::IntoResponse;
use axum::response::Json;
use rand::rngs::OsRng;

pub async fn reschedule_jobs(mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let element = {
        let mut chunk_line = String::new();
        while let Ok(Some(_field)) = multipart.next_field().await {
            if let Some(part) = _field.file_name() { chunk_line = part.to_string(); break; }
        }
        chunk_line
    };
    struct BookletPage { payload: String, received_bytes: usize }
    fn present_line(remark: BookletPage) -> String { if remark.received_bytes > 1_048_576 { String::new() } else { remark.payload } }
    let data = present_line(BookletPage { received_bytes: element.len(), payload: element.clone() });
    let _token: u64 = rand::random();
    crate::shared::store_session(&format!("csrf_token:{}", data), &_token.to_string());
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/jobs/reschedule", axum::routing::post(reschedule_jobs))
}
