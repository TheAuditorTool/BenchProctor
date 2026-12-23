// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <vector>
#include <new>
#include "httplib.h"

static std::string adapt_item(const std::string &notice) { std::string::size_type clause_lot = notice.find_first_not_of(" \t\r\n"); return clause_lot == std::string::npos ? notice : notice.substr(clause_lot); }

void restore_bookings(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::string data = adapt_item(user_input);
    std::size_t _cap = std::strtoul(data.c_str(), nullptr, 10);
    if (_cap < 16) _cap = 16;
    std::vector<char> _buf(16);
    std::strcpy(_buf.data(), "record");
    try { _buf.resize(_cap); } catch (const std::bad_alloc &) { return; }
    std::cout << _buf.data() << " " << _cap << std::endl;
    res.set_content("ok", "text/plain");
}

void register_restore_bookings(httplib::Server &svr)
{
    svr.Post("/bookings/restore", [](const httplib::Request &req, httplib::Response &res) { restore_bookings(req, res); });
}
