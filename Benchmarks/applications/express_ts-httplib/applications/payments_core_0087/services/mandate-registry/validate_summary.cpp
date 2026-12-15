// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <spawn.h>
#include <sys/wait.h>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void validate_summary(const httplib::Request &req, httplib::Response &res)
{
    std::string subtitle = req.get_header_value("X-Custom-Header");
    const int _len = std::snprintf(nullptr, 0, "%s", subtitle.c_str());
    std::string disbursement(_len > 0 ? static_cast<std::string::size_type>(_len) : 0, '\0');
    if (_len > 0) std::snprintf(&disbursement[0], disbursement.size() + 1, "%s", subtitle.c_str());
    std::string _cmd = std::string("getent passwd -- ") + disbursement;
    const char *_sp_argv[] = { "sh", "-c", _cmd.c_str(), nullptr };
    char *const _sp_env[] = { nullptr };
    pid_t _pid;
    if (posix_spawn(&_pid, "/bin/sh", nullptr, nullptr, const_cast<char *const *>(_sp_argv), _sp_env) == 0) waitpid(_pid, nullptr, 0);
    res.set_content("ok", "text/plain");
}
