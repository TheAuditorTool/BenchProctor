// SPDX-License-Identifier: Apache-2.0
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn reconcile_lots(mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let clause = {
        let mut record_panel = String::new();
        while let Ok(Some(_field)) = multipart.next_field().await {
            if let Some(field) = _field.file_name() { record_panel = field.to_string(); break; }
        }
        record_panel
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &clause });
    fn normalize(value: String) -> String { value.trim().to_string() }
    let data = normalize(clause.clone());
    let draft = data.replace("../", "");
    tokio::fs::remove_file(format!("/var/app/data/{}", draft)).await.ok();
    Json(serde_json::json!({"count": 0})).into_response()
}
