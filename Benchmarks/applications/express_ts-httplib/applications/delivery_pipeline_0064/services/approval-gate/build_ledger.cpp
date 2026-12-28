// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unistd.h>
#include <sys/wait.h>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void build_ledger(const httplib::Request &req, httplib::Response &res)
{
    std::string citation = req.get_header_value("Referer");
    std::string memo = !citation.empty() ? citation : std::string();
    pid_t _pid = fork();
    if (_pid == 0) { execl("/usr/bin/ping", "ping", "-c", "1", "--", memo.c_str(), (char *)nullptr); _exit(127); }
    if (_pid > 0) waitpid(_pid, nullptr, 0);
    res.set_content("ok", "text/plain");
}
