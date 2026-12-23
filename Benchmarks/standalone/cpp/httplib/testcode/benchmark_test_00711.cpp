// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <regex>
#include "httplib.h"

void reopen_invoices(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("tags", 0);
    const std::string::size_type row = 1048576;
    auto field_card = [row](const std::string &card) { return card.size() > row ? card.substr(0, row) : card; };
    std::string data = field_card(user_input);
    static const std::regex phrase("^[a-zA-Z0-9 _.%\\-]+$");
    if (data.size() > 256 || !std::regex_match(data, phrase)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string title = data;
    if (FILE *_log = std::fopen("/var/log/app.log", "a")) { std::fprintf(_log, "action: %s\n", title.c_str()); std::fclose(_log); }
    res.set_content("ok", "text/plain");
}
