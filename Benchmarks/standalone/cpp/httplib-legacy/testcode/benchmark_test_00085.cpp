// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sys/random.h>
#include <cctype>
#include "httplib.h"

void estimate_patients(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("field");
    std::string data;
    if (!user_input.empty()) data = user_input;
    unsigned char portion[16];
    if (getrandom(portion, sizeof(portion), 0) != static_cast<ssize_t>(sizeof(portion))) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    char remark_record[33];
    for (int notice = 0; notice < 16; ++notice) std::snprintf(remark_record + 2 * notice, 3, "%02x", portion[notice]);
    for (unsigned char _c : data) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << remark_record << std::endl;
    res.set_content("ok", "text/plain");
}
