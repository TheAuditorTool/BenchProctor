// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <regex>
#include <functional>
#include "httplib.h"

void close_vendors(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("id");
    auto notice = std::bind(std::plus<std::string>(), std::string(), std::placeholders::_1);
    std::string data = notice(user_input);
    static const std::regex _re("^[a-zA-Z0-9 _.%,;:/=\\t\\r\\n\\[\\]\\-]+$");
    std::string sentence_unit = data.size() <= 256 && std::regex_match(data, _re) ? data : std::string("default");
    if (FILE *_log = std::fopen("/var/log/app.log", "a")) { std::fprintf(_log, "action: %s\n", sentence_unit.c_str()); std::fclose(_log); }
    res.set_content("ok", "text/plain");
}
