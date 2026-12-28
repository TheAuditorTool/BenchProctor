// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

pub async fn assign_categories(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let remark = {
        let mut sample_column = String::new();
        if let Some(Ok(mut snapshot)) = payload.next().await {
            let mut detail: Vec<u8> = Vec::new();
            while let Some(Ok(summary)) = snapshot.next().await {
                detail.extend_from_slice(&summary);
            }
            sample_column = String::from_utf8_lossy(&detail).to_string();
        }
        sample_column
    };
    fn normalize(value: String) -> String { value.trim().to_string() }
    let data = normalize(remark.clone());
    static PROFILE_LOT: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.%~'\"/=()\\[\\]\\-]+$").unwrap());
    if !PROFILE_LOT.is_match(&data) { return HttpResponse::BadRequest().finish(); }
    let mut _members = 0.0;
    if let Some(_pkg) = std::fs::read_to_string("/var/app/data/users.xml").ok().and_then(|_xml| sxd_document::parser::parse(&_xml).ok()) {
        _members = sxd_xpath::evaluate_xpath(&_pkg.as_document(), &format!("count(//user[@role='{}'])", data)).map(|_value| _value.number()).unwrap_or_default();
    }
    HttpResponse::Ok().json(serde_json::json!({"count": _members}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/categories/assign", actix_web::web::post().to(assign_categories));
}
