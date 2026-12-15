// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <limits>
#include "httplib.h"

void finalize_installments(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("User-Agent");
    const char _buf[16] = "fixedcontent12";
    const long _parsed = std::strtol(user_input.c_str(), nullptr, 10);
    if (_parsed < std::numeric_limits<int>::min() || _parsed > std::numeric_limits<int>::max()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    int _i = static_cast<int>(_parsed);
    const std::string _content(_buf);
    if (static_cast<std::size_t>(_i) < _content.size()) std::cout << _buf[_i] << std::endl;
    res.set_content("ok", "text/plain");
}

void register_finalize_installments(httplib::Server &svr)
{
    svr.Post("/installments/finalize", [](const httplib::Request &req, httplib::Response &res) { finalize_installments(req, res); });
}
