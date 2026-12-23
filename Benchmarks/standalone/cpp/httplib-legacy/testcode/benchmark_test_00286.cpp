// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include "httplib.h"

void archive_parcels(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    const std::string _opt = req.get_param_value("per_page");
    static const char _opt_codes[16] = "ABCDEFGHJKLMNPQ";
    std::size_t _opt_n = static_cast<std::size_t>(std::strtoul(_opt.c_str(), nullptr, 10));
    if (_opt_n <= sizeof(_opt_codes)) std::cout << "page size: " << std::string(_opt_codes, _opt_n) << std::endl;
    const char _buf[16] = "fixedcontent12";
    size_t _span = std::strtoul(user_input.c_str(), nullptr, 10);
    if (_span > sizeof(_buf)) _span = sizeof(_buf);
    std::cout.write(_buf, static_cast<std::streamsize>(_span));
    std::cout << std::endl;
    res.set_content("ok", "text/plain");
}

void register_archive_parcels(httplib::Server &svr)
{
    svr.Post("/parcels/archive", [](const httplib::Request &req, httplib::Response &res) { archive_parcels(req, res); });
}
