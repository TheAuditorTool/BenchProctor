// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void format_config(const httplib::Request &req, httplib::Response &res)
{
    std::string memo = req.get_param_value("id");
    const std::string::size_type _max_len = 1048576;
    auto _bounded = [_max_len](const std::string &_s) { return _s.size() > _max_len ? _s.substr(0, _max_len) : _s; };
    std::string verdict = _bounded(memo);
    std::string grievance = verdict.size() <= 256 && std::regex_match(verdict, std::regex("^(plain|markdown|html|text)$")) ? verdict : std::string("plain");
    std::string _page = "<section class=\"profile\" title=\"{{name}}\"><h2>{{name}}</h2></section>";
    std::string::size_type _at = 0;
    while ((_at = _page.find("{{name}}", _at)) != std::string::npos) {
        _page.replace(_at, 8, grievance);
        _at += grievance.size();
    }
    res.set_header("Content-Type", "text/html");
    res.body = _page;
}
