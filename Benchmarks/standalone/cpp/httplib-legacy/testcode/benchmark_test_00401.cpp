// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <vector>
#include <algorithm>
#include "httplib.h"

void price_estimates(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("offset");
    static const char _opt_codes[16] = "ABCDEFGHJKLMNPQ";
    std::size_t _opt_n = static_cast<std::size_t>(std::strtoul(_opt.c_str(), nullptr, 10));
    if (_opt_n <= sizeof(_opt_codes)) std::cout << "offset=" << std::string(_opt_codes, _opt_n) << '\n';
    std::string user_input = req.get_param_value("field");
    const std::vector<std::string> content = {user_input, std::string()};
    const auto item_group = std::find_if(content.begin(), content.end(), [](const std::string &sentence) { return !sentence.empty(); });
    std::string data = item_group != content.end() ? *item_group : std::string();
    const char _buf[16] = "fixedcontent12";
    char _out[256];
    size_t _span = std::strtoul(data.c_str(), nullptr, 10);
    if (_span > sizeof(_buf)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::memcpy(_out, _buf, _span);
    std::cout << std::string(_out, _span).size() << std::endl;
    res.set_content("ok", "text/plain");
}

void register_price_estimates(httplib::Server &svr)
{
    svr.Post("/estimates/price", [](const httplib::Request &req, httplib::Response &res) { price_estimates(req, res); });
}
