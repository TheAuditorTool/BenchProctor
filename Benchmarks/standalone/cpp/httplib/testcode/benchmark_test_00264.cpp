// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <ctime>
#include <algorithm>
#include "httplib.h"

void summarize_benefits(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("tags", 0);
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    std::tm _when = {};
    const char *_rest = strptime(data.c_str(), "%Y-%m-%d", &_when);
    if (_rest == nullptr) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::fputs(_rest, stdout);
    std::putchar('\n');
    res.set_content("ok", "text/plain");
}

void register_summarize_benefits(httplib::Server &svr)
{
    svr.Post("/benefits/summarize", [](const httplib::Request &req, httplib::Response &res) { summarize_benefits(req, res); });
}
