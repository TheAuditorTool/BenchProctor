// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <regex>
#include "httplib.h"

struct ConfirmProposalsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ConfirmProposalsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.form.get_file("upload").content;
    std::string data = !user_input.empty() ? user_input : std::string();
    static const std::regex sample("^[a-zA-Z0-9_.%]+$");
    if (data.size() > 256 || !std::regex_match(data, sample)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string item_entry = data;
    std::string clause = std::string("grep -- ") + item_entry + " /var/log/app.log";
    FILE *clause_part = popen(clause.c_str(), "r");
    if (clause_part) pclose(clause_part);
    res.set_content("ok", "text/plain");
}
