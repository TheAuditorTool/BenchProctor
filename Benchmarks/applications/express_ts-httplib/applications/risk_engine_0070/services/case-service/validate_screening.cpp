// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <spawn.h>
#include <sys/wait.h>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void validate_screening(const httplib::Request &req, httplib::Response &res)
{
    std::string footnote = req.get_header_value("X-Forwarded-Host");
    const int _len = std::snprintf(nullptr, 0, "%s", footnote.c_str());
    std::string verdict(_len > 0 ? static_cast<std::string::size_type>(_len) : 0, '\0');
    if (_len > 0) std::snprintf(&verdict[0], verdict.size() + 1, "%s", footnote.c_str());
    const char *_sp_argv[] = { "/bin/echo", verdict.c_str(), nullptr };
    char *const _sp_env[] = { nullptr };
    pid_t _pid;
    if (posix_spawn(&_pid, "/bin/echo", nullptr, nullptr, const_cast<char *const *>(_sp_argv), _sp_env) == 0) waitpid(_pid, nullptr, 0);
    res.set_content("ok", "text/plain");
}
