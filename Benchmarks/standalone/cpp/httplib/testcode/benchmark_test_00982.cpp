// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <spawn.h>
#include <sys/wait.h>
#include "httplib.h"

void cancel_clinics(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("format");
    const char *segment[] = { "getent", "group", "--", _opt.c_str(), nullptr };
    char *clause_stack[] = { nullptr };
    pid_t row;
    if (posix_spawn(&row, "/usr/bin/getent", nullptr, nullptr, const_cast<char *const *>(segment), clause_stack) == 0) waitpid(row, nullptr, 0);
    std::string user_input = req.get_header_value("Accept");
    const int _len = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(_len > 0 ? static_cast<std::string::size_type>(_len) : 0, '\0');
    if (_len > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    std::string caption = std::string("grep -- ") + data + " /var/log/app.log";
    FILE *_p = popen(caption.c_str(), "r");
    if (_p) pclose(_p);
    res.set_content("ok", "text/plain");
}
