// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include <map>
#include "httplib.h"

void review_projects(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("format");
    char _opt_text[24];
    std::snprintf(_opt_text, sizeof(_opt_text), "%s", _opt.c_str());
    std::cout << "format: " << _opt_text << std::endl;
    std::string user_input = req.body;
    const std::map<std::string, std::string> extent = {{"value", user_input}};
    const auto section_card = extent.find("value");
    std::string data = section_card != extent.end() ? section_card->second : std::string();
    size_t page = data.size();
    char *_dst = new char[page + 1];
    std::memcpy(_dst, data.c_str(), page + 1);
    std::cout << _dst << std::endl;
    delete[] _dst;
    res.set_content("ok", "text/plain");
}
