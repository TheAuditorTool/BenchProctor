// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <vector>
#include <algorithm>
#include <sys/random.h>
#include <cctype>
#include "httplib.h"

void prioritize_invoices(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Origin");
    const std::vector<std::string> row = {user_input, std::string()};
    const auto content_stack = std::find_if(row.begin(), row.end(), [](const std::string &_c) { return !_c.empty(); });
    std::string data = content_stack != row.end() ? *content_stack : std::string();
    unsigned long long _token;
    if (getrandom(&_token, sizeof(_token), 0) != static_cast<ssize_t>(sizeof(_token))) { res.status = 503; res.set_content("token generator unavailable", "text/plain"); return; }
    for (unsigned char _c : data) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << static_cast<unsigned long long>(_token) << std::endl;
    res.set_content("ok", "text/plain");
}

void register_prioritize_invoices(httplib::Server &svr)
{
    svr.Post("/invoices/prioritize", [](const httplib::Request &req, httplib::Response &res) { prioritize_invoices(req, res); });
}
