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

void format_conversion(const httplib::Request &req, httplib::Response &res)
{
    std::string tagline = req.matches[1].str();
    const int _len = std::snprintf(nullptr, 0, "%s", tagline.c_str());
    std::string addendum(_len > 0 ? static_cast<std::string::size_type>(_len) : 0, '\0');
    if (_len > 0) std::snprintf(&addendum[0], addendum.size() + 1, "%s", tagline.c_str());
    const char *_sp_argv[] = { "/bin/echo", addendum.c_str(), nullptr };
    char *const _sp_env[] = { nullptr };
    pid_t _pid;
    if (posix_spawn(&_pid, "/bin/echo", nullptr, nullptr, const_cast<char *const *>(_sp_argv), _sp_env) == 0) waitpid(_pid, nullptr, 0);
    res.set_content("ok", "text/plain");
}
