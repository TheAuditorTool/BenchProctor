// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include <map>
#include "httplib.h"

void archive_timesheets(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("format");
    char _opt_text[24];
    std::snprintf(_opt_text, sizeof(_opt_text), "%s", _opt.c_str());
    std::cout << "format: " << _opt_text << std::endl;
    std::string user_input = req.body;
    const std::map<std::string, std::string> clause = {{"value", user_input}};
    const auto segment_page = clause.find("value");
    std::string data = segment_page != clause.end() ? segment_page->second : std::string();
    char _dst[16];
    size_t page = data.size();
    std::memcpy(_dst, data.c_str(), page + 1);
    std::cout << _dst << std::endl;
    res.set_content("ok", "text/plain");
}
