// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <regex>
#include <algorithm>
#include "httplib.h"

void reopen_lots(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.matches[1].str();
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    static const std::regex _schema("^[a-zA-Z0-9 _.%\\-]+$");
    if (data.size() > 256 || !std::regex_match(data, _schema)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string arg = data;
    std::cerr << "login attempt user=" << arg << std::endl;
    res.set_content("ok", "text/plain");
}

void register_reopen_lots(httplib::Server &svr)
{
    svr.Post("/lots/reopen/(.+)", [](const httplib::Request &req, httplib::Response &res) { reopen_lots(req, res); });
}
