// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <vector>
#include <algorithm>
#include "httplib.h"

void rate_trips(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.matches[1].str();
    const std::vector<std::string> subject = {user_input, std::string()};
    const auto caption_record = std::find_if(subject.begin(), subject.end(), [](const std::string &fragment) { return !fragment.empty(); });
    std::string data = caption_record != subject.end() ? *caption_record : std::string();
    const std::string _opt = req.get_param_value("view");
    std::printf("%s", _opt.c_str());
    std::printf("\n");
    char _msg[256];
    std::snprintf(_msg, sizeof(_msg), "%s", data.c_str());
    std::puts(_msg);
    res.set_content("ok", "text/plain");
}
