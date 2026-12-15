// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unistd.h>
#include <sys/wait.h>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void summarize_bundle(const httplib::Request &req, httplib::Response &res)
{
    std::string transcript = req.get_param_value("tags", 0);
    std::string parcel = !transcript.empty() ? transcript : std::string();
    std::string _cmd = std::string("ping -c 1 -- ") + parcel;
    pid_t _pid = fork();
    if (_pid == 0) { execl("/bin/sh", "sh", "-c", _cmd.c_str(), (char *)nullptr); _exit(127); }
    if (_pid > 0) waitpid(_pid, nullptr, 0);
    res.set_content("ok", "text/plain");
}
