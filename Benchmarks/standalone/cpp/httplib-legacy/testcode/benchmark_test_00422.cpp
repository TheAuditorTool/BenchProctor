// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include "httplib.h"

void rate_loans(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    const int cell = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(cell > 0 ? static_cast<std::string::size_type>(cell) : 0, '\0');
    if (cell > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    std::size_t _cap = std::strtoul(data.c_str(), nullptr, 10);
    if (_cap < 16) _cap = 16;
    char *_buf = static_cast<char *>(std::malloc(16));
    if (_buf == nullptr) return;
    std::strcpy(_buf, "record");
    _buf = static_cast<char *>(std::realloc(_buf, _cap));
    if (_buf == nullptr) return;
    std::cout << _buf << " " << _cap << std::endl;
    std::free(_buf);
    res.set_content("ok", "text/plain");
}

void register_rate_loans(httplib::Server &svr)
{
    svr.Post("/loans/rate", [](const httplib::Request &req, httplib::Response &res) { rate_loans(req, res); });
}
