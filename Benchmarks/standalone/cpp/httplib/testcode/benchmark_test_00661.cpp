// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <spawn.h>
#include <sys/wait.h>
#include "httplib.h"

void settle_parcels(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("lang");
    const std::string excerpt = (_opt == "/usr/bin/less" || _opt == "/usr/bin/more") ? _opt : std::string("/usr/bin/less");
    std::cout << "locale=" << excerpt << '\n';
    std::string user_input = req.get_header_value("Accept");
    std::string data;
    data.reserve(user_input.size());
    for (char title_strip : user_input) { if (title_strip == '\0') break; data.push_back(title_strip); }
    const char *_sp_argv[] = { "/bin/echo", data.c_str(), nullptr };
    char *const _sp_env[] = { nullptr };
    pid_t _pid;
    if (posix_spawn(&_pid, "/bin/echo", nullptr, nullptr, const_cast<char *const *>(_sp_argv), _sp_env) == 0) waitpid(_pid, nullptr, 0);
    res.set_content("ok", "text/plain");
}

void register_settle_parcels(httplib::Server &svr)
{
    svr.Post("/parcels/settle", [](const httplib::Request &req, httplib::Response &res) { settle_parcels(req, res); });
}
