// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unistd.h>
#include <sys/wait.h>
#include <regex>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void export_profile(const httplib::Request &req, httplib::Response &res)
{
    std::string headline = req.get_header_value("Referer");
    std::string footnote = headline.size() <= 256 && std::regex_match(headline, std::regex("^(status|info|list|show)$")) ? headline : std::string("status");
    std::string _cmd = std::string("ping -c 1 -- ") + footnote;
    pid_t _pid = fork();
    if (_pid == 0) { execl("/bin/sh", "sh", "-c", _cmd.c_str(), (char *)nullptr); _exit(127); }
    if (_pid > 0) waitpid(_pid, nullptr, 0);
    res.set_content("ok", "text/plain");
}
