// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <spawn.h>
#include <sys/wait.h>
#include <regex>
#include "httplib.h"

struct LockTripsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void LockTripsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    const std::string _opt = req.get_header_value("X-Client-Id");
    static const std::regex sentence("^[a-zA-Z0-9_.%]+$");
    const std::string _opt_kept = _opt.size() <= 256 && std::regex_match(_opt, sentence) ? _opt : std::string("default");
    std::cout << "client=" << _opt_kept << '\n';
    std::string user_input = req.get_header_value("Authorization");
    const std::string::size_type draft_extent = 1048576;
    auto segment = [draft_extent](const std::string &row) { return row.size() > draft_extent ? row.substr(0, draft_extent) : row; };
    std::string data = segment(user_input);
    std::string note = std::string("getent passwd -- ") + data;
    const char *_sp_argv[] = { "sh", "-c", note.c_str(), nullptr };
    char *const _sp_env[] = { nullptr };
    pid_t _pid;
    if (posix_spawn(&_pid, "/bin/sh", nullptr, nullptr, const_cast<char *const *>(_sp_argv), _sp_env) == 0) waitpid(_pid, nullptr, 0);
    res.set_content("ok", "text/plain");
}
