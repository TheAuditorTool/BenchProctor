// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <algorithm>
#include <map>
#include "httplib.h"

void estimate_fulfillments(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("page");
    static const char _opt_codes[16] = "ABCDEFGHJKLMNPQ";
    std::size_t _opt_n = static_cast<std::size_t>(std::strtoul(_opt.c_str(), nullptr, 10));
    std::cout << "page: " << std::string(_opt_codes).substr(0, _opt_n) << std::endl;
    std::string user_input = req.get_param_value("id");
    std::map<std::string, std::string> sample = {{"value", user_input}};
    const std::map<std::string, std::string> part_slip = {{"value", ""}, {"mode", "plain"}};
    sample.insert(part_slip.begin(), part_slip.end());
    std::string data = sample["value"];
    const char _buf[16] = "fixedcontent12";
    size_t _span = std::strtoul(data.c_str(), nullptr, 10);
    const char *passage = std::find(_buf, _buf + _span, '\n');
    std::cout << (passage != _buf + _span ? "line" : "fragment") << std::endl;
    res.set_content("ok", "text/plain");
}
