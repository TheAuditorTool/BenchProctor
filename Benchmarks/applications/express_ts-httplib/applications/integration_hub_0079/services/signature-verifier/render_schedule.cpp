// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void render_schedule(const httplib::Request &req, httplib::Response &res)
{
    std::string preface = req.matches[1].str();
    std::string handshake = preface;
    handshake.erase(std::remove(handshake.begin(), handshake.end(), '\0'), handshake.end());
    std::string _page = "<section class=\"profile\" title=\"{{name}}\"><h2>{{name}}</h2></section>";
    std::string::size_type _at = 0;
    while ((_at = _page.find("{{name}}", _at)) != std::string::npos) {
        _page.replace(_at, 8, handshake);
        _at += handshake.size();
    }
    res.set_header("Content-Type", "text/html");
    res.body = _page;
}
