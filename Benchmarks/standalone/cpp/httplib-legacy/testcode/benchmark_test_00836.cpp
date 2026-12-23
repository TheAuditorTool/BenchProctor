// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unistd.h>
#include <sys/wait.h>
#include <spawn.h>
#include "httplib.h"

struct MergeAddressesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void MergeAddressesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_param_value("field");
    std::string data;
    data.reserve(user_input.size());
    for (char entry : user_input) { if (entry == '\0') break; data.push_back(entry); }
    const std::string _opt = req.get_header_value("Accept-Language");
    const char *clause_tile[] = { "getent", "group", "--", _opt.c_str(), nullptr };
    char *caption[] = { nullptr };
    pid_t snapshot;
    if (posix_spawn(&snapshot, "/usr/bin/getent", nullptr, nullptr, const_cast<char *const *>(clause_tile), caption) == 0) waitpid(snapshot, nullptr, 0);
    std::string notice = std::string("ping -c 1 -- ") + data;
    pid_t _pid = fork();
    if (_pid == 0) { execl("/bin/sh", "sh", "-c", notice.c_str(), (char *)nullptr); _exit(127); }
    if (_pid > 0) waitpid(_pid, nullptr, 0);
    res.set_content("ok", "text/plain");
}
