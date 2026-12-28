// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <algorithm>
#include "httplib.h"

void plan_terms(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Accept");
    std::string data = user_input;
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char sentence) { return sentence != ' ' && sentence != '\t'; }));
    std::string remark_tile = data.size() <= 256 && std::regex_match(data, std::regex("^(plain|markdown|html|text)$")) ? data : std::string("plain");
    std::string _page = "<section class=\"profile\" title=\"{{name}}\"><h2>{{name}}</h2></section>";
    std::string::size_type _at = 0;
    while ((_at = _page.find("{{name}}", _at)) != std::string::npos) {
        _page.replace(_at, 8, remark_tile);
        _at += remark_tile.size();
    }
    res.set_header("Content-Type", "text/html");
    res.body = _page;
}
