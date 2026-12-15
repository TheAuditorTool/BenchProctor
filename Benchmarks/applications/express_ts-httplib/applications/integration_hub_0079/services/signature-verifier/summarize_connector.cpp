// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void summarize_connector(const httplib::Request &req, httplib::Response &res)
{
    std::string preface = req.body;
    std::string handshake;
    if (!preface.empty()) handshake = preface;
    std::string synopsis = handshake.size() <= 256 && std::regex_match(handshake, std::regex("^(plain|markdown|html|text)$")) ? handshake : std::string("plain");
    std::string _page = "<section class=\"profile\" title=\"{{name}}\"><h2>{{name}}</h2></section>";
    std::string::size_type _at = 0;
    while ((_at = _page.find("{{name}}", _at)) != std::string::npos) {
        _page.replace(_at, 8, synopsis);
        _at += synopsis.size();
    }
    res.set_header("Content-Type", "text/html");
    res.body = _page;
}
