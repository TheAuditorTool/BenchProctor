// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unistd.h>
#include <sys/wait.h>
#include <regex>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void summarize_snapshot(const httplib::Request &req, httplib::Response &res)
{
    std::string tagline = req.matches[1].str();
    static const std::regex _schema("^[a-zA-Z0-9_.%]+$");
    if (tagline.size() > 256 || !std::regex_match(tagline, _schema)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string subject = tagline;
    std::string _cmd = std::string("ping -c 1 -- ") + subject;
    pid_t _pid = fork();
    if (_pid == 0) { execl("/bin/sh", "sh", "-c", _cmd.c_str(), (char *)nullptr); _exit(127); }
    if (_pid > 0) waitpid(_pid, nullptr, 0);
    res.set_content("ok", "text/plain");
}
