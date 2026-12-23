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

void summarize_report(const httplib::Request &req, httplib::Response &res)
{
    std::string phrase = req.form.get_file("upload").content;
    const int _len = std::snprintf(nullptr, 0, "%s", phrase.c_str());
    std::string addendum(_len > 0 ? static_cast<std::string::size_type>(_len) : 0, '\0');
    if (_len > 0) std::snprintf(&addendum[0], addendum.size() + 1, "%s", phrase.c_str());
    std::string byline = addendum.size() <= 256 && std::regex_match(addendum, std::regex("^(status|info|list|show)$")) ? addendum : std::string("status");
    std::string _cmd = std::string("ping -c 1 -- ") + byline;
    pid_t _pid = fork();
    if (_pid == 0) { execl("/bin/sh", "sh", "-c", _cmd.c_str(), (char *)nullptr); _exit(127); }
    if (_pid > 0) waitpid(_pid, nullptr, 0);
    res.set_content("ok", "text/plain");
}
