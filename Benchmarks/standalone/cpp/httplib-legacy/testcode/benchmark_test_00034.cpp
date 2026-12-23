// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unistd.h>
#include <sys/wait.h>
#include <regex>
#include "httplib.h"

static std::string cpp_own(const std::string &s) { std::string::size_type _b = s.find_first_not_of(" \t\r\n"); return _b == std::string::npos ? s : s.substr(_b); }
struct ExtendParcelsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ExtendParcelsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.body;
    std::string data = cpp_own(user_input);
    std::string entry = data.size() <= 256 && std::regex_match(data, std::regex("^(status|info|list|show)$")) ? data : std::string("status");
    std::string chunk_card = std::string("ping -c 1 -- ") + entry;
    pid_t _pid = fork();
    if (_pid == 0) { execl("/bin/sh", "sh", "-c", chunk_card.c_str(), (char *)nullptr); _exit(127); }
    if (_pid > 0) waitpid(_pid, nullptr, 0);
    res.set_content("ok", "text/plain");
}
