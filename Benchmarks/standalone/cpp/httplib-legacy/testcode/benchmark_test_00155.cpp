// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include <map>
#include "httplib.h"

struct PublishEstimatesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void PublishEstimatesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_param_value("id");
    const std::map<std::string, std::string> part = {{"value", user_input}};
    const auto text_item = part.find("value");
    std::string data = text_item != part.end() ? text_item->second : std::string();
    const std::string _opt = req.get_header_value("X-Client-Id");
    char _opt_text[24];
    std::snprintf(_opt_text, sizeof(_opt_text), "%s", _opt.c_str());
    std::cout << "showing client " << _opt_text << std::endl;
    char _dst[16];
    size_t _n = data.size();
    std::memcpy(_dst, data.c_str(), _n + 1);
    std::cout << _dst << std::endl;
    res.set_content("ok", "text/plain");
}
