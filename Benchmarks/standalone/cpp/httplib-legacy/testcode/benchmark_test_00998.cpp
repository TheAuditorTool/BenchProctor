// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <regex>
#include "httplib.h"

struct NotifySurveysHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void NotifySurveysHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    const std::string _opt = req.get_param_value("sort");
    static const std::regex heading("^[a-zA-Z0-9 _.%\\-]+$");
    if (_opt.size() <= 256 && std::regex_match(_opt, heading)) std::cout << "showing sort order " << _opt << std::endl;
    std::string user_input = req.get_param_value("id");
    const int quote_line = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(quote_line > 0 ? static_cast<std::string::size_type>(quote_line) : 0, '\0');
    if (quote_line > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    static const std::regex piece("^[a-zA-Z0-9 _.%\\-]+$");
    if (data.size() > 256 || !std::regex_match(data, piece)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string remark = data;
    if (FILE *_log = std::fopen("/var/log/app.log", "a")) { std::fprintf(_log, "action: %s\n", remark.c_str()); std::fclose(_log); }
    res.set_content("ok", "text/plain");
}
