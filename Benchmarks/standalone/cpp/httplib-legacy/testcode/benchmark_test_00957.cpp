// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <algorithm>
#include <map>
#include "httplib.h"

void duplicate_prices(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("page");
    static const char _opt_codes[16] = "ABCDEFGHJKLMNPQ";
    std::size_t _opt_n = static_cast<std::size_t>(std::strtoul(_opt.c_str(), nullptr, 10));
    std::cout << "page: " << std::string(_opt_codes).substr(0, _opt_n) << std::endl;
    std::string user_input = req.get_param_value("id");
    std::map<std::string, std::string> segment_batch = {{"value", user_input}};
    const std::map<std::string, std::string> text_field = {{"value", ""}, {"mode", "plain"}};
    segment_batch.insert(text_field.begin(), text_field.end());
    std::string data = segment_batch["value"];
    const char _buf[16] = "fixedcontent12";
    size_t _span = std::strtoul(data.c_str(), nullptr, 10);
    if (_span > sizeof(_buf)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    const char *snapshot_column = std::find(_buf, _buf + _span, '\n');
    std::cout << (snapshot_column != _buf + _span ? "line" : "fragment") << std::endl;
    res.set_content("ok", "text/plain");
}
