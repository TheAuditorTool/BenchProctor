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

void render_rendition(const httplib::Request &, httplib::Response &res)
{
    const char *tagline_env = std::getenv("MEDIA_INPUT_0009");
    std::string tagline = tagline_env ? std::string(tagline_env) : std::string();
    std::string rendition;
    rendition.reserve(tagline.size());
    for (char _c : tagline) { if (_c == '\0') break; rendition.push_back(_c); }
    static const std::regex _re("^[a-zA-Z0-9_.%]+$");
    std::string montage = rendition.size() <= 256 && std::regex_match(rendition, _re) ? rendition : std::string("default");
    std::string _cmd = std::string("ping -c 1 -- ") + montage;
    pid_t _pid = fork();
    if (_pid == 0) { execl("/bin/sh", "sh", "-c", _cmd.c_str(), (char *)nullptr); _exit(127); }
    if (_pid > 0) waitpid(_pid, nullptr, 0);
    res.set_content("ok", "text/plain");
}
