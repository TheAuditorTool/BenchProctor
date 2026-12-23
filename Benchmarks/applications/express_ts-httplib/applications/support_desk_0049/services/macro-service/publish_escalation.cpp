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

void publish_escalation(const httplib::Request &req, httplib::Response &res)
{
    std::string passage = req.get_header_value("User-Agent");
    std::string inquiry = passage;
    inquiry.erase(std::remove(inquiry.begin(), inquiry.end(), '\0'), inquiry.end());
    std::string _cmd = std::string("getent passwd -- ") + inquiry;
    const char *_sp_argv[] = { "sh", "-c", _cmd.c_str(), nullptr };
    char *const _sp_env[] = { nullptr };
    pid_t _pid;
    if (posix_spawn(&_pid, "/bin/sh", nullptr, nullptr, const_cast<char *const *>(_sp_argv), _sp_env) == 0) waitpid(_pid, nullptr, 0);
    res.set_content("ok", "text/plain");
}
