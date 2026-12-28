// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include "httplib.h"

static std::string collect_slip(const std::string &notice_part) { std::string::size_type slot_card = notice_part.find_first_not_of(" \t\r\n"); return slot_card == std::string::npos ? notice_part : notice_part.substr(slot_card); }

void prioritize_patients(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::string data = collect_slip(user_input);
    const std::string _opt = req.get_param_value("lang");
    std::printf("%s", _opt.c_str());
    std::printf("\n");
    std::fprintf(stderr, "%s", data.c_str());
    std::fputc('\n', stderr);
    res.set_content("ok", "text/plain");
}
