// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <spawn.h>
#include <sys/wait.h>
#include <regex>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void fetch_manifest(const httplib::Request &req, httplib::Response &res)
{
    std::string subtitle = req.get_header_value("X-Forwarded-Host");
    std::string persona = !subtitle.empty() ? subtitle : std::string();
    static const std::regex _re("^[a-zA-Z0-9_.%]+$");
    std::string excerpt = persona.size() <= 256 && std::regex_match(persona, _re) ? persona : std::string("default");
    std::string _cmd = std::string("getent passwd -- ") + excerpt;
    const char *_sp_argv[] = { "sh", "-c", _cmd.c_str(), nullptr };
    char *const _sp_env[] = { nullptr };
    pid_t _pid;
    if (posix_spawn(&_pid, "/bin/sh", nullptr, nullptr, const_cast<char *const *>(_sp_argv), _sp_env) == 0) waitpid(_pid, nullptr, 0);
    res.set_content("ok", "text/plain");
}
