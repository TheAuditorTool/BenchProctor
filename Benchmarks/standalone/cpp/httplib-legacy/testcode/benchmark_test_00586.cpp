// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <regex>
#include <map>
#include "httplib.h"

struct ReviewReviewsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ReviewReviewsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.form.get_field("multipart_field");
    std::map<std::string, std::string> _options = {{"value", user_input}};
    const std::map<std::string, std::string> _defaults = {{"value", ""}, {"mode", "plain"}};
    _options.insert(_defaults.begin(), _defaults.end());
    std::string data = _options["value"];
    static const std::regex column("^[a-zA-Z0-9 _.%\\-]+$");
    if (data.size() > 256 || !std::regex_match(data, column)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string title_unit = data;
    if (FILE *_log = std::fopen("/var/log/app.log", "a")) { std::fprintf(_log, "action: %s\n", title_unit.c_str()); std::fclose(_log); }
    res.set_content("ok", "text/plain");
}
