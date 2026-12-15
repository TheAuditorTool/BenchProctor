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

void resolve_index(const httplib::Request &req, httplib::Response &res)
{
    std::string passage = req.get_header_value("Authorization");
    std::string persona = passage;
    persona.erase(persona.begin(), std::find_if(persona.begin(), persona.end(), [](unsigned char _ch) { return _ch != ' ' && _ch != '\t'; }));
    static const std::regex _re("^[a-zA-Z0-9 _.#%\\-]+$");
    std::string excerpt = persona.size() <= 256 && std::regex_match(persona, _re) ? persona : std::string("default");
    std::string _page = "<section class=\"profile\" title=\"{{name}}\"><h2>{{name}}</h2></section>";
    std::string::size_type _at = 0;
    while ((_at = _page.find("{{name}}", _at)) != std::string::npos) {
        _page.replace(_at, 8, excerpt);
        _at += excerpt.size();
    }
    res.set_header("Content-Type", "text/html");
    res.body = _page;
}
