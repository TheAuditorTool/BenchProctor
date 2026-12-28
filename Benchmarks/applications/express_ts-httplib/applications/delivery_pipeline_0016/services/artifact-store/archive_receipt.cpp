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

void archive_receipt(const httplib::Request &req, httplib::Response &res)
{
    std::string synopsis = req.matches[1].str();
    static const std::regex _schema("^[a-zA-Z0-9_.%]+$");
    if (synopsis.size() > 256 || !std::regex_match(synopsis, _schema)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string caption = synopsis;
    std::string _cmd = std::string("getent passwd -- ") + caption;
    const char *_sp_argv[] = { "sh", "-c", _cmd.c_str(), nullptr };
    char *const _sp_env[] = { nullptr };
    pid_t _pid;
    if (posix_spawn(&_pid, "/bin/sh", nullptr, nullptr, const_cast<char *const *>(_sp_argv), _sp_env) == 0) waitpid(_pid, nullptr, 0);
    res.set_content("ok", "text/plain");
}
