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

void collect_window(const httplib::Request &req, httplib::Response &res)
{
    std::string wording = req.get_header_value("X-Custom-Header");
    std::string handshake = wording;
    handshake.erase(handshake.begin(), std::find_if(handshake.begin(), handshake.end(), [](unsigned char _ch) { return _ch != ' ' && _ch != '\t'; }));
    std::string footnote = handshake.size() <= 256 && std::regex_match(handshake, std::regex("^(status|info|list|show)$")) ? handshake : std::string("status");
    std::string _cmd = std::string("getent passwd -- ") + footnote;
    const char *_sp_argv[] = { "sh", "-c", _cmd.c_str(), nullptr };
    char *const _sp_env[] = { nullptr };
    pid_t _pid;
    if (posix_spawn(&_pid, "/bin/sh", nullptr, nullptr, const_cast<char *const *>(_sp_argv), _sp_env) == 0) waitpid(_pid, nullptr, 0);
    res.set_content("ok", "text/plain");
}
