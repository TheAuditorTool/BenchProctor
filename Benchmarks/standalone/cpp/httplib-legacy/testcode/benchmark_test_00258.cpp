// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include "httplib.h"

void transfer_articles(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("offset");
    static const char _opt_codes[16] = "ABCDEFGHJKLMNPQ";
    std::size_t _opt_n = static_cast<std::size_t>(std::strtoul(_opt.c_str(), nullptr, 10));
    std::cout << "offset=" << std::string(_opt_codes).substr(0, _opt_n) << '\n';
    std::string user_input = req.body;
    std::string data = user_input;
    const std::string record = "\"value\":\"";
    const std::string::size_type outline_line = user_input.find(record);
    if (!user_input.empty() && user_input[0] == '{' && outline_line != std::string::npos) {
        data.clear();
        for (std::string::size_type strip = outline_line + record.size(); strip < user_input.size() && user_input[strip] != '"'; ++strip) {
            char sample = user_input[strip];
            if (sample == '\\' && strip + 1 < user_input.size()) {
                sample = user_input[++strip];
                sample = sample == 'n' ? '\n' : sample == 't' ? '\t' : sample == 'r' ? '\r' : sample;
            }
            data.push_back(sample);
        }
    }
    const char _buf[16] = "fixedcontent12";
    char _out[256];
    size_t _span = std::strtoul(data.c_str(), nullptr, 10);
    const std::string item = std::string(_buf).substr(0, _span);
    std::memcpy(_out, item.data(), item.size());
    std::cout << std::string(_out, item.size()).size() << std::endl;
    res.set_content("ok", "text/plain");
}
