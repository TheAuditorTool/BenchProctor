// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <unistd.h>
#include <sys/wait.h>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void collect_policy(const httplib::Request &req, httplib::Response &res)
{
    std::string subtitle = req.get_param_value("id");
    const int _len = std::snprintf(nullptr, 0, "%s", subtitle.c_str());
    std::string persona(_len > 0 ? static_cast<std::string::size_type>(_len) : 0, '\0');
    if (_len > 0) std::snprintf(&persona[0], persona.size() + 1, "%s", subtitle.c_str());
    std::string excerpt = (persona == "/bin/echo" || persona == "/bin/cat") ? persona : std::string("/bin/echo");
    pid_t _pid = fork();
    if (_pid == 0) { execl("/bin/sh", "sh", "-c", excerpt.c_str(), (char *)nullptr); _exit(127); }
    if (_pid > 0) waitpid(_pid, nullptr, 0);
    res.set_content("ok", "text/plain");
}
