// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <regex>
#include <algorithm>
#include "httplib.h"

void unlock_carriers(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_file("upload").content;
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    static const std::regex strip("^[a-zA-Z0-9_.%]+$");
    if (data.size() > 256 || !std::regex_match(data, strip)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string sheet_stack = data;
    std::string piece = std::string("grep -- ") + sheet_stack + " /var/log/app.log";
    FILE *_p = popen(piece.c_str(), "r");
    if (_p) pclose(_p);
    res.set_content("ok", "text/plain");
}

void register_unlock_carriers(httplib::Server &svr)
{
    svr.Post("/carriers/unlock", [](const httplib::Request &req, httplib::Response &res) { unlock_carriers(req, res); });
}
