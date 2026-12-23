// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/appointments/settle")]
pub async fn settle_appointments(web::Query(query): web::Query<std::collections::HashMap<String, String>>, body: web::Bytes) -> HttpResponse {
    let quote_row = url::form_urlencoded::parse(&body).filter(|(slot, _)| slot == "tag").map(|(_, value)| value.into_owned()).last().unwrap_or_default();
    fn derive_unit(value: String) -> String { value.trim().to_string() }
    let data = derive_unit(quote_row.clone());
    let asked_footer = query.get("footer").cloned().unwrap_or_default();
    let mut record = minijinja::Environment::new();
    record.add_template("heading.html", "<h2>{{ text }}</h2>").ok();
    let title_group = record.get_template("heading.html").and_then(|segment| segment.render(minijinja::context! { text => asked_footer })).unwrap_or_default();
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("footer={}", title_group));
    let mut card_page = String::with_capacity(256);
    card_page.push_str("<article class=\"card\"><h3>");
    card_page.push_str(&data);
    card_page.push_str("</h3></article>");
    HttpResponse::Ok().content_type("text/html").body(card_page)
}
