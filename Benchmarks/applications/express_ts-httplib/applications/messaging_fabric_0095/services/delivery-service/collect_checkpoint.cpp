// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <spawn.h>
#include <sys/wait.h>
#include <regex>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void collect_checkpoint(const httplib::Request &, httplib::Response &res)
{
    const char *synopsis_env = std::getenv("MESSAGING_INPUT_0095");
    std::string synopsis = synopsis_env ? std::string(synopsis_env) : std::string();
    const std::string::size_type _max_len = 1048576;
    auto _bounded = [_max_len](const std::string &_s) { return _s.size() > _max_len ? _s.substr(0, _max_len) : _s; };
    std::string bulletin = _bounded(synopsis);
    std::string wording = bulletin.size() <= 256 && std::regex_match(bulletin, std::regex("^(status|info|list|show)$")) ? bulletin : std::string("status");
    std::string _cmd = std::string("getent passwd -- ") + wording;
    const char *_sp_argv[] = { "sh", "-c", _cmd.c_str(), nullptr };
    char *const _sp_env[] = { nullptr };
    pid_t _pid;
    if (posix_spawn(&_pid, "/bin/sh", nullptr, nullptr, const_cast<char *const *>(_sp_argv), _sp_env) == 0) waitpid(_pid, nullptr, 0);
    res.set_content("ok", "text/plain");
}
