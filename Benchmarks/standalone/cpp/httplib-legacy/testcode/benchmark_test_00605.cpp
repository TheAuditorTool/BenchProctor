// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include "httplib.h"

void publish_expenses(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("offset");
    static const char _opt_codes[16] = "ABCDEFGHJKLMNPQ";
    std::size_t _opt_n = static_cast<std::size_t>(std::strtoul(_opt.c_str(), nullptr, 10));
    std::cout << "offset=" << std::string(_opt_codes).substr(0, _opt_n) << '\n';
    std::string user_input = req.body;
    std::string data = user_input;
    const std::string sample = "\"value\":\"";
    const std::string::size_type posting_column = user_input.find(sample);
    if (!user_input.empty() && user_input[0] == '{' && posting_column != std::string::npos) {
        data.clear();
        for (std::string::size_type strip = posting_column + sample.size(); strip < user_input.size() && user_input[strip] != '"'; ++strip) {
            char outline = user_input[strip];
            if (outline == '\\' && strip + 1 < user_input.size()) {
                outline = user_input[++strip];
                outline = outline == 'n' ? '\n' : outline == 't' ? '\t' : outline == 'r' ? '\r' : outline;
            }
            data.push_back(outline);
        }
    }
    const char _buf[16] = "fixedcontent12";
    char _out[256];
    size_t _span = std::strtoul(data.c_str(), nullptr, 10);
    if (_span > sizeof(_out)) _span = sizeof(_out);
    std::memcpy(_out, _buf, _span);
    std::cout << std::string(_out, _span).size() << std::endl;
    res.set_content("ok", "text/plain");
}
