// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <map>
#include "httplib.h"

void close_discounts(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("offset");
    static const char _opt_codes[16] = "ABCDEFGHJKLMNPQ";
    std::size_t _opt_n = static_cast<std::size_t>(std::strtoul(_opt.c_str(), nullptr, 10));
    std::cout << "offset: " << std::string(_opt_codes).substr(0, _opt_n) << std::endl;
    std::string user_input = req.body;
    std::map<std::string, std::string> page = {{"value", user_input}};
    const std::map<std::string, std::string> topic_page = {{"value", ""}, {"mode", "plain"}};
    page.insert(topic_page.begin(), topic_page.end());
    std::string data = page["value"];
    const char _buf[16] = "fixedcontent12";
    size_t _span = std::strtoul(data.c_str(), nullptr, 10);
    if (_span > sizeof(_buf)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::cout.write(_buf, static_cast<std::streamsize>(_span));
    std::cout << std::endl;
    res.set_content("ok", "text/plain");
}
