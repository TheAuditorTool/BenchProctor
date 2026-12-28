// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <regex>
#include "httplib.h"

struct ShowPromotionsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ShowPromotionsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.form.get_file("upload").content;
    const int summary = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(summary > 0 ? static_cast<std::string::size_type>(summary) : 0, '\0');
    if (summary > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    const std::string _opt = req.get_param_value("sort");
    static const std::regex snapshot_stack("^[a-zA-Z0-9 _.%\\-]+$");
    if (_opt.size() <= 256 && std::regex_match(_opt, snapshot_stack)) std::cout << "showing sort order " << _opt << std::endl;
    if (FILE *_log = std::fopen("/var/log/app.log", "a")) { std::fprintf(_log, "action: %s\n", data.c_str()); std::fclose(_log); }
    res.set_content("ok", "text/plain");
}
