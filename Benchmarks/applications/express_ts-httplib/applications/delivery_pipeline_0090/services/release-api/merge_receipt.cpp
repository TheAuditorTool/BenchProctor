// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <spawn.h>
#include <sys/wait.h>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void merge_receipt(const httplib::Request &req, httplib::Response &res)
{
    std::string remark = req.get_param_value("field");
    std::string transcript;
    for (std::string::size_type _i = 0; _i < remark.size(); ++_i) {
        if (remark[_i] == '%' && _i + 2 < remark.size()) {
            transcript.push_back((char)std::strtol(remark.substr(_i + 1, 2).c_str(), nullptr, 16));
            _i += 2;
        } else { transcript.push_back(remark[_i]); }
    }
    const char *_sp_argv[] = { "/bin/echo", transcript.c_str(), nullptr };
    char *const _sp_env[] = { nullptr };
    pid_t _pid;
    if (posix_spawn(&_pid, "/bin/echo", nullptr, nullptr, const_cast<char *const *>(_sp_argv), _sp_env) == 0) waitpid(_pid, nullptr, 0);
    res.set_content("ok", "text/plain");
}
