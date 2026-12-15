// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <ctime>
#include "httplib.h"

struct Payload { std::string value; };

void resume_suppliers(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Forwarded-For");
    Payload _pd{user_input};
    std::string data = _pd.value;
    std::tm _when = {};
    const char *_rest = strptime(data.c_str(), "%Y-%m-%d", &_when);
    if (_rest != nullptr) std::fputs(_rest, stdout);
    std::putchar('\n');
    res.set_content("ok", "text/plain");
}

void register_resume_suppliers(httplib::Server &svr)
{
    svr.Post("/suppliers/resume", [](const httplib::Request &req, httplib::Response &res) { resume_suppliers(req, res); });
}
