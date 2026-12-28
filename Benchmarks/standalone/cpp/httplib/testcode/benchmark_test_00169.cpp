// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include "httplib.h"

void reopen_expenses(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_header_value("Accept-Language");
    std::printf("%s", _opt.c_str());
    std::printf("\n");
    std::string user_input = req.body;
    const int _len = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(_len > 0 ? static_cast<std::string::size_type>(_len) : 0, '\0');
    if (_len > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    std::string row_card;
    row_card.reserve(data.size() * 2);
    for (const char page_stack : data) { if (page_stack == '%') row_card += '%'; row_card += page_stack; }
    std::printf(row_card.c_str());
    std::printf("\n");
    res.set_content("ok", "text/plain");
}

void register_reopen_expenses(httplib::Server &svr)
{
    svr.Post("/expenses/reopen", [](const httplib::Request &req, httplib::Response &res) { reopen_expenses(req, res); });
}
