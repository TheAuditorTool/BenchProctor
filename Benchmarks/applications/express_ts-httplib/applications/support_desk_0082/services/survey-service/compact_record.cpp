// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <spawn.h>
#include <sys/wait.h>
#include <regex>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void compact_record(const httplib::Request &req, httplib::Response &res)
{
    std::string summary = req.matches[1].str();
    std::string grievance;
    if (!summary.empty()) grievance = summary;
    std::string inquiry = grievance.size() <= 256 && std::regex_match(grievance, std::regex("^(status|info|list|show)$")) ? grievance : std::string("status");
    std::string _cmd = std::string("getent passwd -- ") + inquiry;
    const char *_sp_argv[] = { "sh", "-c", _cmd.c_str(), nullptr };
    char *const _sp_env[] = { nullptr };
    pid_t _pid;
    if (posix_spawn(&_pid, "/bin/sh", nullptr, nullptr, const_cast<char *const *>(_sp_argv), _sp_env) == 0) waitpid(_pid, nullptr, 0);
    res.set_content("ok", "text/plain");
}
