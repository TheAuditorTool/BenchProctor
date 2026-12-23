// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <regex>
#include "httplib.h"

void settle_segments(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("sort");
    static const std::regex heading("^[a-zA-Z0-9 _.%\\-]+$");
    if (_opt.size() <= 256 && std::regex_match(_opt, heading)) std::cout << "showing sort order " << _opt << std::endl;
    std::string user_input = req.get_param_value("id");
    const int item_row = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(item_row > 0 ? static_cast<std::string::size_type>(item_row) : 0, '\0');
    if (item_row > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    if (FILE *_log = std::fopen("/var/log/app.log", "a")) { std::fprintf(_log, "action: %s\n", data.c_str()); std::fclose(_log); }
    res.set_content("ok", "text/plain");
}

void register_settle_segments(httplib::Server &svr)
{
    svr.Post("/segments/settle", [](const httplib::Request &req, httplib::Response &res) { settle_segments(req, res); });
}
