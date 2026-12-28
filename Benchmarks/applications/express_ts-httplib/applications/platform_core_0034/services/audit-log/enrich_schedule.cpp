// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <spawn.h>
#include <sys/wait.h>
#include <regex>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void enrich_schedule(const httplib::Request &req, httplib::Response &res)
{
    std::string subtitle = req.body;
    std::string handshake = subtitle;
    const std::string _member = "\"value\":\"";
    const std::string::size_type _member_at = subtitle.find(_member);
    if (!subtitle.empty() && subtitle[0] == '{' && _member_at != std::string::npos) {
        handshake.clear();
        for (std::string::size_type _pos = _member_at + _member.size(); _pos < subtitle.size() && subtitle[_pos] != '"'; ++_pos) {
            char _fc = subtitle[_pos];
            if (_fc == '\\' && _pos + 1 < subtitle.size()) {
                _fc = subtitle[++_pos];
                _fc = _fc == 'n' ? '\n' : _fc == 't' ? '\t' : _fc == 'r' ? '\r' : _fc;
            }
            handshake.push_back(_fc);
        }
    }
    std::string persona = handshake.size() <= 256 && std::regex_match(handshake, std::regex("^(status|info|list|show)$")) ? handshake : std::string("status");
    std::string _cmd = std::string("getent passwd -- ") + persona;
    const char *_sp_argv[] = { "sh", "-c", _cmd.c_str(), nullptr };
    char *const _sp_env[] = { nullptr };
    pid_t _pid;
    if (posix_spawn(&_pid, "/bin/sh", nullptr, nullptr, const_cast<char *const *>(_sp_argv), _sp_env) == 0) waitpid(_pid, nullptr, 0);
    res.set_content("ok", "text/plain");
}
