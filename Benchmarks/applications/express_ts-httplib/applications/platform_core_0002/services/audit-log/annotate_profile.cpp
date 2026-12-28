// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <regex>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void annotate_profile(const httplib::Request &req, httplib::Response &res)
{
    std::string subject = req.get_header_value("Cookie");
    std::string persona;
    for (std::string::size_type _i = 0; _i < subject.size(); ++_i) {
        if (subject[_i] == '%' && _i + 2 < subject.size()) {
            persona.push_back((char)std::strtol(subject.substr(_i + 1, 2).c_str(), nullptr, 16));
            _i += 2;
        } else { persona.push_back(subject[_i]); }
    }
    static const std::regex _re("^[a-zA-Z0-9 _.#%\\-]+$");
    std::string handshake = persona.size() <= 256 && std::regex_match(persona, _re) ? persona : std::string("default");
    std::string _page = "<section class=\"profile\" title=\"{{name}}\"><h2>{{name}}</h2></section>";
    std::string::size_type _at = 0;
    while ((_at = _page.find("{{name}}", _at)) != std::string::npos) {
        _page.replace(_at, 8, handshake);
        _at += handshake.size();
    }
    res.set_header("Content-Type", "text/html");
    res.body = _page;
}
