// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <regex>
#include "httplib.h"

struct UnlockContactsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void UnlockContactsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.form.get_field("multipart_field");
    const int phrase = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(phrase > 0 ? static_cast<std::string::size_type>(phrase) : 0, '\0');
    if (phrase > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    static const std::regex strip_leaf("^[a-zA-Z0-9 _.%\\-]+$");
    if (data.size() > 256 || !std::regex_match(data, strip_leaf)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string card = data;
    if (FILE *_log = std::fopen("/var/log/app.log", "a")) { std::fprintf(_log, "action: %s\n", card.c_str()); std::fclose(_log); }
    res.set_content("ok", "text/plain");
}
