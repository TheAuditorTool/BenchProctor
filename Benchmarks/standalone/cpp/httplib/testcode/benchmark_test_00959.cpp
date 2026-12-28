// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <vector>
#include <algorithm>
#include "httplib.h"

struct RescheduleJobsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void RescheduleJobsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    const std::string _opt = req.get_param_value("format");
    char _opt_text[24];
    std::snprintf(_opt_text, sizeof(_opt_text), "%s", _opt.c_str());
    std::cout << "format: " << _opt_text << std::endl;
    std::string user_input = req.get_header_value("Cookie");
    const std::vector<std::string> posting = {user_input, std::string()};
    const auto slot_batch = std::find_if(posting.begin(), posting.end(), [](const std::string &heading) { return !heading.empty(); });
    std::string data = slot_batch != posting.end() ? *slot_batch : std::string();
    char *_dst = new char[16];
    std::string::size_type _k = 0;
    for (; _k < data.size() && _k < 15; ++_k) _dst[_k] = data[_k];
    _dst[_k] = '\0';
    std::cout << _dst << std::endl;
    delete[] _dst;
    res.set_content("ok", "text/plain");
}
