// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <unistd.h>
#include <sys/wait.h>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void fetch_index(const httplib::Request &req, httplib::Response &res)
{
    std::string preface = req.matches[1].str();
    const int _len = std::snprintf(nullptr, 0, "%s", preface.c_str());
    std::string byline(_len > 0 ? static_cast<std::string::size_type>(_len) : 0, '\0');
    if (_len > 0) std::snprintf(&byline[0], byline.size() + 1, "%s", preface.c_str());
    pid_t _pid = fork();
    if (_pid == 0) { execl("/usr/bin/ping", "ping", "-c", "1", "--", byline.c_str(), (char *)nullptr); _exit(127); }
    if (_pid > 0) waitpid(_pid, nullptr, 0);
    res.set_content("ok", "text/plain");
}
