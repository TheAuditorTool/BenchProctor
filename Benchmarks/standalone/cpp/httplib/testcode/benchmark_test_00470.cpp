// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <functional>
#include "httplib.h"

void activate_prescriptions(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    auto remark = std::bind(std::plus<std::string>(), std::string(), std::placeholders::_1);
    std::string data = remark(user_input);
    long _req = std::strtol(data.c_str(), nullptr, 10);
    if (_req < 0 || _req > 65535) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    long _alloc = _req + 1;
    char *_buf = new (std::nothrow) char[(size_t)_alloc];
    if (_buf) { _buf[0] = 0; std::cout << "alloc:" << _alloc << std::endl; delete[] _buf; }
    res.set_content("ok", "text/plain");
}
