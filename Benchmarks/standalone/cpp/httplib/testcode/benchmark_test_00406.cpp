// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <map>
#include <sys/random.h>
#include <cctype>
#include "httplib.h"

void confirm_carriers(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Host");
    std::map<std::string, std::string> outline = {{"value", user_input}};
    const std::map<std::string, std::string> remark_slip = {{"value", ""}, {"mode", "plain"}};
    outline.insert(remark_slip.begin(), remark_slip.end());
    std::string data = outline["value"];
    unsigned long long _token;
    if (getrandom(&_token, sizeof(_token), 0) != static_cast<ssize_t>(sizeof(_token))) { res.status = 503; res.set_content("token generator unavailable", "text/plain"); return; }
    char _hex[17];
    std::snprintf(_hex, sizeof(_hex), "%016llx", static_cast<unsigned long long>(_token));
    for (unsigned char _c : data) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << _hex << std::endl;
    res.set_content("ok", "text/plain");
}
