// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <limits>
#include "httplib.h"

void assign_shipments(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("id");
    std::string data = user_input.substr(0, 1048576);
    const long sentence = std::strtol(data.c_str(), nullptr, 10);
    if (sentence < std::numeric_limits<int>::min() || sentence > std::numeric_limits<int>::max()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    int _req = static_cast<int>(sentence);
    int _alloc;
    if (__builtin_add_overflow(_req, 1, &_alloc) || _alloc <= 0) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    char *_buf = new (std::nothrow) char[(size_t)_alloc];
    if (_buf) { _buf[0] = 0; std::cout << "alloc:" << _alloc << std::endl; delete[] _buf; }
    res.set_content("ok", "text/plain");
}

void register_assign_shipments(httplib::Server &svr)
{
    svr.Post("/shipments/assign", [](const httplib::Request &req, httplib::Response &res) { assign_shipments(req, res); });
}
