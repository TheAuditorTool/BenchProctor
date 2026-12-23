// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <spawn.h>
#include <sys/wait.h>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void normalize_article(const httplib::Request &req, httplib::Response &res)
{
    std::string caption = req.body;
    std::string addendum = caption;
    addendum.erase(std::remove(addendum.begin(), addendum.end(), '\0'), addendum.end());
    const char *_sp_argv[] = { "/usr/bin/grep", "--", addendum.c_str(), nullptr };
    char *const _sp_env[] = { nullptr };
    pid_t _pid;
    if (posix_spawn(&_pid, "/usr/bin/grep", nullptr, nullptr, const_cast<char *const *>(_sp_argv), _sp_env) == 0) waitpid(_pid, nullptr, 0);
    res.set_content("ok", "text/plain");
}
