// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <spawn.h>
#include <sys/wait.h>
#include <regex>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void load_manifest(const httplib::Request &req, httplib::Response &res)
{
    std::string headline = req.get_header_value("Accept");
    std::string persona = headline;
    persona.erase(std::remove(persona.begin(), persona.end(), '\0'), persona.end());
    static const std::regex _re("^[a-zA-Z0-9_.%]+$");
    std::string handshake = persona.size() <= 256 && std::regex_match(persona, _re) ? persona : std::string("default");
    std::string _cmd = std::string("getent passwd -- ") + handshake;
    const char *_sp_argv[] = { "sh", "-c", _cmd.c_str(), nullptr };
    char *const _sp_env[] = { nullptr };
    pid_t _pid;
    if (posix_spawn(&_pid, "/bin/sh", nullptr, nullptr, const_cast<char *const *>(_sp_argv), _sp_env) == 0) waitpid(_pid, nullptr, 0);
    res.set_content("ok", "text/plain");
}
