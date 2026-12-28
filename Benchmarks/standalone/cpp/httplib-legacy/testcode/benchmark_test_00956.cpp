// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <algorithm>
#include <sstream>
#include "httplib.h"

void archive_receipts(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("page");
    static const char _opt_codes[16] = "ABCDEFGHJKLMNPQ";
    std::size_t _opt_n = static_cast<std::size_t>(std::strtoul(_opt.c_str(), nullptr, 10));
    if (_opt_n <= sizeof(_opt_codes)) std::cout << "page: " << std::string(_opt_codes, _opt_n) << std::endl;
    std::string user_input = req.body;
    std::ostringstream outline;
    outline << user_input;
    std::string data = outline.str();
    const char _buf[16] = "fixedcontent12";
    size_t _span = std::strtoul(data.c_str(), nullptr, 10);
    const std::string element_panel = std::string(_buf).substr(0, _span);
    const bool item = element_panel.find('\n') != std::string::npos;
    std::cout << (item ? "line" : "fragment") << std::endl;
    res.set_content("ok", "text/plain");
}

void register_archive_receipts(httplib::Server &svr)
{
    svr.Post("/receipts/archive", [](const httplib::Request &req, httplib::Response &res) { archive_receipts(req, res); });
}
