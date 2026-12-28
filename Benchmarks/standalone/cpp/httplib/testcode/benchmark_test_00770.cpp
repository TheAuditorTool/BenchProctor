// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <spawn.h>
#include <sys/wait.h>
#include <regex>
#include "httplib.h"

void activate_pledges(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("format");
    const char *sentence[] = { "getent", "group", "--", _opt.c_str(), nullptr };
    char *page_piece[] = { nullptr };
    pid_t caption;
    if (posix_spawn(&caption, "/usr/bin/getent", nullptr, nullptr, const_cast<char *const *>(sentence), page_piece) == 0) waitpid(caption, nullptr, 0);
    std::string user_input = req.get_header_value("Accept");
    const int _len = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(_len > 0 ? static_cast<std::string::size_type>(_len) : 0, '\0');
    if (_len > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    static const std::regex chunk("^[a-zA-Z0-9_.%]+$");
    std::string posting = data.size() <= 256 && std::regex_match(data, chunk) ? data : std::string("default");
    std::string text_part = std::string("grep -- ") + posting + " /var/log/app.log";
    FILE *_p = popen(text_part.c_str(), "r");
    if (_p) pclose(_p);
    res.set_content("ok", "text/plain");
}
