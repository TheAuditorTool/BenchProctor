// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <unistd.h>
#include <sys/wait.h>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void validate_report(const httplib::Request &req, httplib::Response &res)
{
    std::string subtitle = req.get_header_value("Accept");
    const int _len = std::snprintf(nullptr, 0, "%s", subtitle.c_str());
    std::string handshake(_len > 0 ? static_cast<std::string::size_type>(_len) : 0, '\0');
    if (_len > 0) std::snprintf(&handshake[0], handshake.size() + 1, "%s", subtitle.c_str());
    std::string persona = (handshake == "/bin/echo" || handshake == "/bin/cat") ? handshake : std::string("/bin/echo");
    pid_t _pid = fork();
    if (_pid == 0) { execl(persona.c_str(), persona.c_str(), (char *)nullptr); _exit(127); }
    if (_pid > 0) waitpid(_pid, nullptr, 0);
    res.set_content("ok", "text/plain");
}
