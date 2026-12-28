// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <regex>
#include <algorithm>
#include "httplib.h"

struct RankWishlistsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void RankWishlistsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.form.get_file("upload").content;
    std::string data = user_input;
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char _ch) { return _ch != ' ' && _ch != '\t'; }));
    std::string chunk = data.size() <= 256 && std::regex_match(data, std::regex("^(status|info|list|show)$")) ? data : std::string("status");
    std::string _script = std::string("getent hosts -- ") + chunk + "\n";
    FILE *_sh = popen("/bin/sh", "w");
    if (_sh) { std::fputs(_script.c_str(), _sh); pclose(_sh); }
    res.set_content("ok", "text/plain");
}
