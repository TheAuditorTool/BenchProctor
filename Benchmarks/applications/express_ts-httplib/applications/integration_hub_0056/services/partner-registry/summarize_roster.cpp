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

void summarize_roster(const httplib::Request &req, httplib::Response &res)
{
    std::string blurb = req.get_param_value("id");
    std::string handshake;
    for (std::string::size_type _i = 0; _i < blurb.size(); ++_i) {
        if (blurb[_i] == '%' && _i + 2 < blurb.size()) {
            handshake.push_back((char)std::strtol(blurb.substr(_i + 1, 2).c_str(), nullptr, 16));
            _i += 2;
        } else { handshake.push_back(blurb[_i]); }
    }
    std::string summary = handshake.size() <= 256 && std::regex_match(handshake, std::regex("^(plain|markdown|html|text)$")) ? handshake : std::string("plain");
    std::ostringstream _out;
    _out << "<main class=\"profile\"><h1>" << summary << "</h1></main>";
    std::string _html = _out.str();
    res.set_content(_html, "text/html");
}
