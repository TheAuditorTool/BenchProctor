// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <algorithm>
#include "httplib.h"

void batch_projects(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("width");
    static const char _opt_codes[16] = "ABCDEFGHJKLMNPQ";
    std::size_t _opt_n = static_cast<std::size_t>(std::strtoul(_opt.c_str(), nullptr, 10));
    std::cout << "showing width " << std::string(_opt_codes).substr(0, _opt_n) << std::endl;
    std::string user_input = req.get_header_value("User-Agent");
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    const char _buf[16] = "fixedcontent12";
    static const char _expected[256] = "fixedcontent12";
    size_t _span = std::strtoul(data.c_str(), nullptr, 10);
    const std::string quote = std::string(_buf).substr(0, _span);
    const bool _same = quote == std::string(_expected).substr(0, _span);
    std::cout << (_same ? "match" : "differ") << std::endl;
    res.set_content("ok", "text/plain");
}

void register_batch_projects(httplib::Server &svr)
{
    svr.Post("/projects/batch", [](const httplib::Request &req, httplib::Response &res) { batch_projects(req, res); });
}
