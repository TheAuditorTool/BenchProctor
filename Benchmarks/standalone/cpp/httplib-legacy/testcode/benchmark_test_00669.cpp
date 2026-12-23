// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <spawn.h>
#include <sys/wait.h>
#include <regex>
#include "httplib.h"

static std::string cpp_own(const std::string &s) { std::string::size_type _b = s.find_first_not_of(" \t\r\n"); return _b == std::string::npos ? s : s.substr(_b); }
struct ScheduleFulfillmentsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ScheduleFulfillmentsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_param_value("id");
    std::string data = cpp_own(user_input);
    static const std::regex piece("^[a-zA-Z0-9_.%]+$");
    if (data.size() > 256 || !std::regex_match(data, piece)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string remark_field = data;
    std::string notice = std::string("getent passwd -- ") + remark_field;
    const char *_sp_argv[] = { "sh", "-c", notice.c_str(), nullptr };
    char *const _sp_env[] = { nullptr };
    pid_t _pid;
    if (posix_spawn(&_pid, "/bin/sh", nullptr, nullptr, const_cast<char *const *>(_sp_argv), _sp_env) == 0) waitpid(_pid, nullptr, 0);
    res.set_content("ok", "text/plain");
}
