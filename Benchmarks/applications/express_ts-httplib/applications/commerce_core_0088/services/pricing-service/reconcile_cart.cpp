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

void reconcile_cart(const httplib::Request &req, httplib::Response &res)
{
    std::string wording = req.get_header_value("Cookie");
    const std::string::size_type _max_len = 1048576;
    auto _bounded = [_max_len](const std::string &_s) { return _s.size() > _max_len ? _s.substr(0, _max_len) : _s; };
    std::string voucher = _bounded(wording);
    static const std::regex _schema("^[a-zA-Z0-9_.%]+$");
    if (voucher.size() > 256 || !std::regex_match(voucher, _schema)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string backorder = voucher;
    std::string _cmd = std::string("getent passwd -- ") + backorder;
    const char *_sp_argv[] = { "sh", "-c", _cmd.c_str(), nullptr };
    char *const _sp_env[] = { nullptr };
    pid_t _pid;
    if (posix_spawn(&_pid, "/bin/sh", nullptr, nullptr, const_cast<char *const *>(_sp_argv), _sp_env) == 0) waitpid(_pid, nullptr, 0);
    res.set_content("ok", "text/plain");
}
