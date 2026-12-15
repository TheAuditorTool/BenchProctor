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

void reconcile_window(const httplib::Request &req, httplib::Response &res)
{
    std::string blurb = req.get_header_value("X-Custom-Header");
    std::string restock;
    if (!blurb.empty()) restock = blurb;
    std::string _cmd = std::string("ping -c 1 -- ") + restock;
    pid_t _pid = fork();
    if (_pid == 0) { execl("/bin/sh", "sh", "-c", _cmd.c_str(), (char *)nullptr); _exit(127); }
    if (_pid > 0) waitpid(_pid, nullptr, 0);
    res.set_content("ok", "text/plain");
}
