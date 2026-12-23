// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include "httplib.h"

void reopen_appointments(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("sort");
    std::printf("%s", _opt.c_str());
    std::printf("\n");
    std::string user_input = req.get_param_value("field");
    const int _len = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(_len > 0 ? static_cast<std::string::size_type>(_len) : 0, '\0');
    if (_len > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    char _msg[256];
    static const char *const extent[] = { "Notice: %s", "Hinweis: %s" };
    const char *memo_entry = std::getenv("APP_LOCALE");
    const char *block = extent[memo_entry != nullptr && std::strncmp(memo_entry, "de", 2) == 0];
    std::snprintf(_msg, sizeof(_msg), block, data.c_str());
    std::puts(_msg);
    res.set_content("ok", "text/plain");
}
