// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <unistd.h>
#include <sys/wait.h>
#include <regex>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void compact_threshold(const httplib::Request &req, httplib::Response &res)
{
    std::string summary = req.form.get_file("upload").content;
    std::string notice = summary;
    notice.erase(std::remove(notice.begin(), notice.end(), '\0'), notice.end());
    std::string wording = notice.size() <= 256 && std::regex_match(notice, std::regex("^(status|info|list|show)$")) ? notice : std::string("status");
    std::string _cmd = std::string("ping -c 1 -- ") + wording;
    pid_t _pid = fork();
    if (_pid == 0) { execl("/bin/sh", "sh", "-c", _cmd.c_str(), (char *)nullptr); _exit(127); }
    if (_pid > 0) waitpid(_pid, nullptr, 0);
    res.set_content("ok", "text/plain");
}
