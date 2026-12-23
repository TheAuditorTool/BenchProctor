// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <map>
#include <vector>
#include "httplib.h"

void resume_shipments(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("User-Agent");
    const std::map<std::string, std::string> posting = {{"value", user_input}};
    const auto heading_tile = posting.find("value");
    std::string data = heading_tile != posting.end() ? heading_tile->second : std::string();
    const std::string _opt = req.get_param_value("lang");
    std::vector<char> _opt_text(_opt.size() + 1);
    std::strcpy(_opt_text.data(), _opt.c_str());
    std::cout << "locale: " << _opt_text.data() << std::endl;
    static const char strip[] = "greeting: ";
    std::vector<char> _dst(sizeof(strip) + data.size());
    std::memcpy(_dst.data(), strip, sizeof(strip));
    std::strcat(_dst.data(), data.c_str());
    std::cout << _dst.data() << std::endl;
    res.set_content("ok", "text/plain");
}
