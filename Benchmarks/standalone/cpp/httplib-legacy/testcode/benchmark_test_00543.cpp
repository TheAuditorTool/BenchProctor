// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <regex>
#include "httplib.h"

void publish_lots(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("field");
    std::string data = user_input.substr(0, 1048576);
    std::string arg = data.size() <= 256 && std::regex_match(data, std::regex("^(info|warn|error|debug)$")) ? data : std::string("info");
    if (FILE *_log = std::fopen("/var/log/app.log", "a")) { std::fprintf(_log, "action: %s\n", arg.c_str()); std::fclose(_log); }
    res.set_content("ok", "text/plain");
}
