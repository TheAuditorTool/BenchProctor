// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void audit_quota(const httplib::Request &req, httplib::Response &res)
{
    std::string subtitle = req.get_header_value("User-Agent");
    std::string handshake;
    handshake.reserve(subtitle.size());
    for (char _c : subtitle) { if (_c == '\0') break; handshake.push_back(_c); }
    std::string persona = handshake.size() <= 256 && std::regex_match(handshake, std::regex("^(plain|markdown|html|text)$")) ? handshake : std::string("plain");
    std::ostringstream _out;
    _out << "<main class=\"profile\"><h1>" << persona << "</h1></main>";
    std::string _html = _out.str();
    res.set_content(_html, "text/html");
}
