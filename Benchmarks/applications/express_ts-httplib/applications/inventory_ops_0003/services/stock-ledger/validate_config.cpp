// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <spawn.h>
#include <sys/wait.h>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void validate_config(const httplib::Request &req, httplib::Response &res)
{
    std::string notice = req.get_header_value("Authorization");
    std::string restock = notice;
    restock.erase(restock.begin(), std::find_if(restock.begin(), restock.end(), [](unsigned char _ch) { return _ch != ' ' && _ch != '\t'; }));
    const char *_sp_argv[] = { "/usr/bin/grep", "--", restock.c_str(), nullptr };
    char *const _sp_env[] = { nullptr };
    pid_t _pid;
    if (posix_spawn(&_pid, "/usr/bin/grep", nullptr, nullptr, const_cast<char *const *>(_sp_argv), _sp_env) == 0) waitpid(_pid, nullptr, 0);
    res.set_content("ok", "text/plain");
}
