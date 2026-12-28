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

void collect_ledger(const httplib::Request &req, httplib::Response &res)
{
    std::string paragraph = req.get_param_value("field");
    std::string persona;
    for (std::string::size_type _i = 0; _i < paragraph.size(); ++_i) {
        if (paragraph[_i] == '%' && _i + 2 < paragraph.size()) {
            persona.push_back((char)std::strtol(paragraph.substr(_i + 1, 2).c_str(), nullptr, 16));
            _i += 2;
        } else { persona.push_back(paragraph[_i]); }
    }
    static const std::regex _schema("^[a-zA-Z0-9_.%]+$");
    if (persona.size() > 256 || !std::regex_match(persona, _schema)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string blurb = persona;
    std::string _cmd = std::string("ls -- ") + blurb;
    std::system(_cmd.c_str());
    res.set_content("ok", "text/plain");
}
