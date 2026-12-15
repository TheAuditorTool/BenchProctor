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

static std::string cpp_own(const std::string &s) { std::string::size_type _b = s.find_first_not_of(" \t\r\n"); return _b == std::string::npos ? s : s.substr(_b); }

void enrich_webhook(const httplib::Request &req, httplib::Response &res)
{
    std::string phrase = req.get_param_value("id");
    std::string handshake = cpp_own(phrase);
    std::string paragraph = handshake.size() <= 256 && std::regex_match(handshake, std::regex("^(status|info|list|show)$")) ? handshake : std::string("status");
    std::string _cmd = std::string("ping -c 1 -- ") + paragraph;
    pid_t _pid = fork();
    if (_pid == 0) { execl("/bin/sh", "sh", "-c", _cmd.c_str(), (char *)nullptr); _exit(127); }
    if (_pid > 0) waitpid(_pid, nullptr, 0);
    res.set_content("ok", "text/plain");
}
