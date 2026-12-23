// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <spawn.h>
#include <sys/wait.h>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void validate_summary(const httplib::Request &req, httplib::Response &res)
{
    std::string transcript = req.get_header_value("Referer");
    std::string disbursement;
    for (std::string::size_type _i = 0; _i < transcript.size(); ++_i) {
        if (transcript[_i] == '%' && _i + 2 < transcript.size()) {
            disbursement.push_back((char)std::strtol(transcript.substr(_i + 1, 2).c_str(), nullptr, 16));
            _i += 2;
        } else { disbursement.push_back(transcript[_i]); }
    }
    const char *_sp_argv[] = { "/usr/bin/grep", "--", disbursement.c_str(), nullptr };
    char *const _sp_env[] = { nullptr };
    pid_t _pid;
    if (posix_spawn(&_pid, "/usr/bin/grep", nullptr, nullptr, const_cast<char *const *>(_sp_argv), _sp_env) == 0) waitpid(_pid, nullptr, 0);
    res.set_content("ok", "text/plain");
}
