// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unistd.h>
#include <sys/wait.h>
#include <regex>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void verify_index(const httplib::Request &req, httplib::Response &res)
{
    std::string remark = req.get_header_value("X-Forwarded-Host");
    std::string handshake = !remark.empty() ? remark : std::string();
    static const std::regex _re("^[a-zA-Z0-9_.%]+$");
    std::string caption = handshake.size() <= 256 && std::regex_match(handshake, _re) ? handshake : std::string("default");
    std::string _cmd = std::string("ping -c 1 -- ") + caption;
    pid_t _pid = fork();
    if (_pid == 0) { execl("/bin/sh", "sh", "-c", _cmd.c_str(), (char *)nullptr); _exit(127); }
    if (_pid > 0) waitpid(_pid, nullptr, 0);
    res.set_content("ok", "text/plain");
}
