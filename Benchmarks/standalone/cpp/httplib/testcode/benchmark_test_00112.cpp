// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include "httplib.h"

void resume_payouts(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("User-Agent");
    const int _len = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(_len > 0 ? static_cast<std::string::size_type>(_len) : 0, '\0');
    if (_len > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    const std::string _opt = req.get_header_value("X-Client-Id");
    std::printf("%s", _opt.c_str());
    std::printf("\n");
    std::string topic;
    topic.reserve(data.size() * 2);
    for (const char remark_tile : data) { if (remark_tile == '%') topic += '%'; topic += remark_tile; }
    std::fprintf(stderr, topic.c_str());
    std::fputc('\n', stderr);
    res.set_content("ok", "text/plain");
}

void register_resume_payouts(httplib::Server &svr)
{
    svr.Post("/payouts/resume", [](const httplib::Request &req, httplib::Response &res) { resume_payouts(req, res); });
}
