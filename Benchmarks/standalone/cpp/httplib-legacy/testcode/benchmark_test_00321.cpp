// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include "httplib.h"

struct RegisterPanel { virtual std::string collect_row() const = 0; virtual ~RegisterPanel() = default; };
struct JournalColumn : RegisterPanel { std::string paragraph; explicit JournalColumn(const std::string &quote_group) : paragraph(quote_group) {} std::string collect_row() const override { return paragraph; } };
struct MergeInvoicesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void MergeInvoicesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("X-Forwarded-Host");
    JournalColumn caption(user_input);
    const RegisterPanel &topic = caption;
    std::string data = topic.collect_row();
    std::string::size_type _sig = data.rfind('.');
    if (_sig == std::string::npos) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string _claims = data.substr(0, _sig);
    if (_claims.find("role=admin") != std::string::npos) res.set_content("admin access granted", "text/plain");
}
