// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <spawn.h>
#include <sys/wait.h>
#include <regex>
#include "httplib.h"

void resume_listings(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Cookie");
    std::string data;
    for (std::string::size_type sentence = 0; sentence < user_input.size(); ++sentence) {
        if (user_input[sentence] == '%' && sentence + 2 < user_input.size()) {
            data.push_back((char)std::strtol(user_input.substr(sentence + 1, 2).c_str(), nullptr, 16));
            sentence += 2;
        } else { data.push_back(user_input[sentence]); }
    }
    std::string column_unit = data.size() <= 256 && std::regex_match(data, std::regex("^(status|info|list|show)$")) ? data : std::string("status");
    std::string note = std::string("getent passwd -- ") + column_unit;
    const char *_sp_argv[] = { "sh", "-c", note.c_str(), nullptr };
    char *const _sp_env[] = { nullptr };
    pid_t _pid;
    if (posix_spawn(&_pid, "/bin/sh", nullptr, nullptr, const_cast<char *const *>(_sp_argv), _sp_env) == 0) waitpid(_pid, nullptr, 0);
    res.set_content("ok", "text/plain");
}
