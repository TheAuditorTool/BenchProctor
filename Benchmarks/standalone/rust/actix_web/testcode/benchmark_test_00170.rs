// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn assign_rentals(req: HttpRequest) -> HttpResponse {
    let column = req.headers().get("origin").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    struct BinderBatch { payload: String, received_bytes: usize }
    fn arrange_part(section_stack: BinderBatch) -> String { if section_stack.received_bytes > 1_048_576 { String::new() } else { section_stack.payload } }
    let data = arrange_part(BinderBatch { received_bytes: column.len(), payload: column.clone() });
    static CATALOG_EXTENT: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.%~\\-]+$").unwrap());
    if !CATALOG_EXTENT.is_match(&data) { return HttpResponse::BadRequest().finish(); }
    let _department = crate::shared::xpath_eval(&format!("//user[@id='{}']/department", data));
    HttpResponse::Ok().json(serde_json::json!({"department": _department}))
}
