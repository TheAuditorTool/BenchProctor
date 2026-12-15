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

void fetch_bundle(const httplib::Request &req, httplib::Response &res)
{
    std::string passage = req.get_param_value("tags", 0);
    std::string handshake;
    if (!passage.empty()) handshake = passage;
    static const std::regex _re("^[a-zA-Z0-9 _.#~\\-]+$");
    std::string caption = handshake.size() <= 256 && std::regex_match(handshake, _re) ? handshake : std::string("default");
    std::string _path = std::string("/var/app/data/") + caption;
    if (FILE *_f = std::fopen(_path.c_str(), "w")) std::fclose(_f);
    res.set_content("ok", "text/plain");
}
