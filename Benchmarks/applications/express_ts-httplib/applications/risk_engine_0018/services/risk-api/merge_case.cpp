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

void merge_case(const httplib::Request &req, httplib::Response &res)
{
    std::string remark = req.get_header_value("Referer");
    std::string grievance = remark;
    grievance.erase(std::remove(grievance.begin(), grievance.end(), '\0'), grievance.end());
    const char *_sp_argv[] = { "/usr/bin/grep", "--", grievance.c_str(), nullptr };
    char *const _sp_env[] = { nullptr };
    pid_t _pid;
    if (posix_spawn(&_pid, "/usr/bin/grep", nullptr, nullptr, const_cast<char *const *>(_sp_argv), _sp_env) == 0) waitpid(_pid, nullptr, 0);
    res.set_content("ok", "text/plain");
}
