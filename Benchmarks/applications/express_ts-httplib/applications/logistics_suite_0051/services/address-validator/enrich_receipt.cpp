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

void enrich_receipt(const httplib::Request &req, httplib::Response &res)
{
    std::string caption = req.get_header_value("X-Custom-Header");
    std::string consignment = caption;
    consignment.erase(std::remove(consignment.begin(), consignment.end(), '\0'), consignment.end());
    std::string _cmd = std::string("getent passwd -- ") + consignment;
    const char *_sp_argv[] = { "sh", "-c", _cmd.c_str(), nullptr };
    char *const _sp_env[] = { nullptr };
    pid_t _pid;
    if (posix_spawn(&_pid, "/bin/sh", nullptr, nullptr, const_cast<char *const *>(_sp_argv), _sp_env) == 0) waitpid(_pid, nullptr, 0);
    res.set_content("ok", "text/plain");
}
