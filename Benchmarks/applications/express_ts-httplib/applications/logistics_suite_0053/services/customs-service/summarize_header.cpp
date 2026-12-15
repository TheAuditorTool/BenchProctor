// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <spawn.h>
#include <sys/wait.h>
#include <regex>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void summarize_header(const httplib::Request &req, httplib::Response &res)
{
    std::string heading = req.get_header_value("X-Tag", "", 0);
    std::string parcel = !heading.empty() ? heading : std::string();
    std::string consignment = parcel.size() <= 256 && std::regex_match(parcel, std::regex("^(status|info|list|show)$")) ? parcel : std::string("status");
    std::string _cmd = std::string("getent passwd -- ") + consignment;
    const char *_sp_argv[] = { "sh", "-c", _cmd.c_str(), nullptr };
    char *const _sp_env[] = { nullptr };
    pid_t _pid;
    if (posix_spawn(&_pid, "/bin/sh", nullptr, nullptr, const_cast<char *const *>(_sp_argv), _sp_env) == 0) waitpid(_pid, nullptr, 0);
    res.set_content("ok", "text/plain");
}
