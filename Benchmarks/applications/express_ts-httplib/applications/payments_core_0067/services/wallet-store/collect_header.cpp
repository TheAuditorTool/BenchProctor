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

void collect_header(const httplib::Request &req, httplib::Response &res)
{
    std::string summary = req.get_header_value("X-Tag", "", 0);
    std::string ledger;
    if (!summary.empty()) ledger = summary;
    const char *_sp_argv[] = { "/usr/bin/grep", "--", ledger.c_str(), nullptr };
    char *const _sp_env[] = { nullptr };
    pid_t _pid;
    if (posix_spawn(&_pid, "/usr/bin/grep", nullptr, nullptr, const_cast<char *const *>(_sp_argv), _sp_env) == 0) waitpid(_pid, nullptr, 0);
    res.set_content("ok", "text/plain");
}
