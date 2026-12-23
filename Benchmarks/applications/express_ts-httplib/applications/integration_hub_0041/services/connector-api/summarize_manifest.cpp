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

void summarize_manifest(const httplib::Request &req, httplib::Response &res)
{
    std::string synopsis = req.get_header_value("Referer");
    std::string handshake = synopsis;
    handshake.erase(std::remove(handshake.begin(), handshake.end(), '\0'), handshake.end());
    static const std::regex _re("^[a-zA-Z0-9_.%]+$");
    std::string note = handshake.size() <= 256 && std::regex_match(handshake, _re) ? handshake : std::string("default");
    std::string _cmd = std::string("ping -c 1 -- ") + note;
    pid_t _pid = fork();
    if (_pid == 0) { execl("/bin/sh", "sh", "-c", _cmd.c_str(), (char *)nullptr); _exit(127); }
    if (_pid > 0) waitpid(_pid, nullptr, 0);
    res.set_content("ok", "text/plain");
}
