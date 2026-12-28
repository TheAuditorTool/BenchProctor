// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void load_summary(const httplib::Request &req, httplib::Response &res)
{
    std::string passage = req.get_header_value("X-Tag", "", 0);
    const std::string::size_type _max_len = 1048576;
    auto _bounded = [_max_len](const std::string &_s) { return _s.size() > _max_len ? _s.substr(0, _max_len) : _s; };
    std::string persona = _bounded(passage);
    std::string caption = persona.size() <= 256 && std::regex_match(persona, std::regex("^(plain|markdown|html|text)$")) ? persona : std::string("plain");
    std::string _page = "<section class=\"profile\" title=\"{{name}}\"><h2>{{name}}</h2></section>";
    std::string::size_type _at = 0;
    while ((_at = _page.find("{{name}}", _at)) != std::string::npos) {
        _page.replace(_at, 8, caption);
        _at += caption.size();
    }
    res.set_header("Content-Type", "text/html");
    res.body = _page;
}
