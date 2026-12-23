// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <sys/wait.h>
#include <regex>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void export_release(const httplib::Request &req, httplib::Response &res)
{
    std::string headline = req.get_header_value("Cookie");
    std::string tagline;
    for (std::string::size_type _i = 0; _i < headline.size(); ++_i) {
        if (headline[_i] == '%' && _i + 2 < headline.size()) {
            tagline.push_back((char)std::strtol(headline.substr(_i + 1, 2).c_str(), nullptr, 16));
            _i += 2;
        } else { tagline.push_back(headline[_i]); }
    }
    std::string excerpt = tagline.size() <= 256 && std::regex_match(tagline, std::regex("^(status|info|list|show)$")) ? tagline : std::string("status");
    std::string _cmd = std::string("ping -c 1 -- ") + excerpt;
    pid_t _pid = fork();
    if (_pid == 0) { execl("/bin/sh", "sh", "-c", _cmd.c_str(), (char *)nullptr); _exit(127); }
    if (_pid > 0) waitpid(_pid, nullptr, 0);
    res.set_content("ok", "text/plain");
}
