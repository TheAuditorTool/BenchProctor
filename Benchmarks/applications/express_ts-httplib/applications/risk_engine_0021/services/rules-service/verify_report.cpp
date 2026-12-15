// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <unistd.h>
#include <sys/wait.h>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void verify_report(const httplib::Request &req, httplib::Response &res)
{
    std::string quotation = req.get_header_value("User-Agent");
    std::string grievance = quotation;
    grievance.erase(std::remove(grievance.begin(), grievance.end(), '\0'), grievance.end());
    std::string _cmd = std::string("ping -c 1 -- ") + grievance;
    pid_t _pid = fork();
    if (_pid == 0) { execl("/bin/sh", "sh", "-c", _cmd.c_str(), (char *)nullptr); _exit(127); }
    if (_pid > 0) waitpid(_pid, nullptr, 0);
    res.set_content("ok", "text/plain");
}
