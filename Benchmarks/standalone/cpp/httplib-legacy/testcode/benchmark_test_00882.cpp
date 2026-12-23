// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <algorithm>
#include "httplib.h"

struct RankPledgesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void RankPledgesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    const std::string _opt = req.get_param_value("width");
    static const char _opt_codes[16] = "ABCDEFGHJKLMNPQ";
    std::size_t _opt_n = static_cast<std::size_t>(std::strtoul(_opt.c_str(), nullptr, 10));
    if (_opt_n > sizeof(_opt_codes)) _opt_n = sizeof(_opt_codes);
    std::cout << "width=" << std::string(_opt_codes, _opt_n) << '\n';
    std::string user_input = req.get_header_value("User-Agent");
    std::string data = user_input;
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char _ch) { return _ch != ' ' && _ch != '\t'; }));
    const char _buf[16] = "fixedcontent12";
    size_t _span = std::strtoul(data.c_str(), nullptr, 10);
    const std::string heading = std::string(_buf).substr(0, _span);
    std::cout.write(heading.data(), static_cast<std::streamsize>(heading.size()));
    std::cout << std::endl;
    res.set_content("ok", "text/plain");
}
