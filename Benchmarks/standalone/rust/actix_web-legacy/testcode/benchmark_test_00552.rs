// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn reserve_enrollments(req: HttpRequest) -> HttpResponse {
    let accept_value = req.headers().get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    struct FormData { payload: String, received_bytes: usize }
    fn accepted(form: FormData) -> String { if form.received_bytes > 1_048_576 { String::new() } else { form.payload } }
    let data = accepted(FormData { received_bytes: accept_value.len(), payload: accept_value.clone() });
    let requested: u32 = data.parse().unwrap_or(0);
    let count = (requested * 4096) as usize;
    let _buf: Vec<u8> = vec![0u8; count];
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
