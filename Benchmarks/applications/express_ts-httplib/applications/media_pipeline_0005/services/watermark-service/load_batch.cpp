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

void load_batch(const httplib::Request &req, httplib::Response &res)
{
    std::string footnote = req.get_header_value("X-Custom-Header");
    const int _len = std::snprintf(nullptr, 0, "%s", footnote.c_str());
    std::string montage(_len > 0 ? static_cast<std::string::size_type>(_len) : 0, '\0');
    if (_len > 0) std::snprintf(&montage[0], montage.size() + 1, "%s", footnote.c_str());
    std::string rendition = (montage == "/bin/echo" || montage == "/bin/cat") ? montage : std::string("/bin/echo");
    pid_t _pid = fork();
    if (_pid == 0) { execl(rendition.c_str(), rendition.c_str(), (char *)nullptr); _exit(127); }
    if (_pid > 0) waitpid(_pid, nullptr, 0);
    res.set_content("ok", "text/plain");
}
