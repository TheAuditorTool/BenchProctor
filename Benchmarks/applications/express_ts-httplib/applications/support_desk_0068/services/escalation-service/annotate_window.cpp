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

void annotate_window(const httplib::Request &req, httplib::Response &res)
{
    std::string wording = req.get_header_value("X-Custom-Header");
    std::string grievance = wording;
    grievance.erase(std::remove(grievance.begin(), grievance.end(), '\0'), grievance.end());
    pid_t _pid = fork();
    if (_pid == 0) { execl("/usr/bin/ping", "ping", "-c", "1", "--", grievance.c_str(), (char *)nullptr); _exit(127); }
    if (_pid > 0) waitpid(_pid, nullptr, 0);
    res.set_content("ok", "text/plain");
}
