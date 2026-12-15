// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <regex>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void prune_connector(const httplib::Request &req, httplib::Response &res)
{
    std::string note = req.get_header_value("X-Forwarded-For");
    const int _len = std::snprintf(nullptr, 0, "%s", note.c_str());
    std::string handshake(_len > 0 ? static_cast<std::string::size_type>(_len) : 0, '\0');
    if (_len > 0) std::snprintf(&handshake[0], handshake.size() + 1, "%s", note.c_str());
    static const std::regex _re("^[a-zA-Z0-9 _.#%\\-]+$");
    std::string blurb = handshake.size() <= 256 && std::regex_match(handshake, _re) ? handshake : std::string("default");
    std::ostringstream _out;
    _out << "<main class=\"profile\"><h1>" << blurb << "</h1></main>";
    std::string _html = _out.str();
    res.set_content(_html, "text/html");
}
