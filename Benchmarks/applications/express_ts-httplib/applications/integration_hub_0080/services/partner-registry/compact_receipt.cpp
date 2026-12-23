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

void compact_receipt(const httplib::Request &req, httplib::Response &res)
{
    std::string blurb = req.get_header_value("Accept");
    const std::string::size_type _max_len = 1048576;
    auto _bounded = [_max_len](const std::string &_s) { return _s.size() > _max_len ? _s.substr(0, _max_len) : _s; };
    std::string handshake = _bounded(blurb);
    static const std::regex _schema("^[a-zA-Z0-9_.%]+$");
    if (handshake.size() > 256 || !std::regex_match(handshake, _schema)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string notice = handshake;
    std::string _cmd = std::string("getent passwd -- ") + notice;
    const char *_sp_argv[] = { "sh", "-c", _cmd.c_str(), nullptr };
    char *const _sp_env[] = { nullptr };
    pid_t _pid;
    if (posix_spawn(&_pid, "/bin/sh", nullptr, nullptr, const_cast<char *const *>(_sp_argv), _sp_env) == 0) waitpid(_pid, nullptr, 0);
    res.set_content("ok", "text/plain");
}
