// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <regex>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void render_roster(const httplib::Request &req, httplib::Response &res)
{
    std::string subtitle = req.body;
    std::string::size_type _trim_end = subtitle.size();
    while (_trim_end > 0 && (subtitle[_trim_end - 1] == ' ' || subtitle[_trim_end - 1] == '\t')) --_trim_end;
    std::string handshake = subtitle.substr(0, _trim_end);
    std::string persona = handshake.size() <= 256 && std::regex_match(handshake, std::regex("^(config|data|index|schema)$")) ? handshake : std::string("config");
    std::string _path = std::string("/var/app/data/") + persona;
    std::remove(_path.c_str());
    res.set_content("ok", "text/plain");
}
