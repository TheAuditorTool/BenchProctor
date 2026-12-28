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

void build_checkpoint(const httplib::Request &req, httplib::Response &res)
{
    std::string snippet = req.body;
    std::string montage = snippet;
    const std::string _member = "\"value\":\"";
    const std::string::size_type _member_at = snippet.find(_member);
    if (!snippet.empty() && snippet[0] == '{' && _member_at != std::string::npos) {
        montage.clear();
        for (std::string::size_type _pos = _member_at + _member.size(); _pos < snippet.size() && snippet[_pos] != '"'; ++_pos) {
            char _fc = snippet[_pos];
            if (_fc == '\\' && _pos + 1 < snippet.size()) {
                _fc = snippet[++_pos];
                _fc = _fc == 'n' ? '\n' : _fc == 't' ? '\t' : _fc == 'r' ? '\r' : _fc;
            }
            montage.push_back(_fc);
        }
    }
    pid_t _pid = fork();
    if (_pid == 0) { execl("/usr/bin/ping", "ping", "-c", "1", "--", montage.c_str(), (char *)nullptr); _exit(127); }
    if (_pid > 0) waitpid(_pid, nullptr, 0);
    res.set_content("ok", "text/plain");
}
