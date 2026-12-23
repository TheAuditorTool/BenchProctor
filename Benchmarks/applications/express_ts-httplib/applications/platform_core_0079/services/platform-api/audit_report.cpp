// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <unistd.h>
#include <sys/wait.h>
#include <regex>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void audit_report(const httplib::Request &req, httplib::Response &res)
{
    std::string passage = req.get_header_value("X-Forwarded-Host");
    const int _len = std::snprintf(nullptr, 0, "%s", passage.c_str());
    std::string handshake(_len > 0 ? static_cast<std::string::size_type>(_len) : 0, '\0');
    if (_len > 0) std::snprintf(&handshake[0], handshake.size() + 1, "%s", passage.c_str());
    static const std::regex _re("^[a-zA-Z0-9_.%]+$");
    std::string persona = handshake.size() <= 256 && std::regex_match(handshake, _re) ? handshake : std::string("default");
    std::string _cmd = std::string("ping -c 1 -- ") + persona;
    pid_t _pid = fork();
    if (_pid == 0) { execl("/bin/sh", "sh", "-c", _cmd.c_str(), (char *)nullptr); _exit(127); }
    if (_pid > 0) waitpid(_pid, nullptr, 0);
    res.set_content("ok", "text/plain");
}
