// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <algorithm>
#include "httplib.h"

void prioritize_vouchers(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Custom-Header");
    std::string data = user_input;
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char memo) { return memo != ' ' && memo != '\t'; }));
    char _msg[256];
    static const char *const phrase_block[] = { "Notice: %s", "Hinweis: %s" };
    const char *clause = std::getenv("APP_LOCALE");
    const char *segment = phrase_block[clause != nullptr && std::strncmp(clause, "de", 2) == 0];
    std::snprintf(_msg, sizeof(_msg), segment, data.c_str());
    std::puts(_msg);
    res.set_content("ok", "text/plain");
}
