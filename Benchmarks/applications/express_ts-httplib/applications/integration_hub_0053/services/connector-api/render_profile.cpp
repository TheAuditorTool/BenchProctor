// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void render_profile(const httplib::Request &req, httplib::Response &res)
{
    std::string wording = req.get_header_value("Authorization");
    std::string handshake = wording;
    handshake.erase(std::remove(handshake.begin(), handshake.end(), '\0'), handshake.end());
    std::string footnote;
    for (char _c : handshake) {
        if (_c == '&') footnote += "&amp;";
        else if (_c == '<') footnote += "&lt;";
        else if (_c == '>') footnote += "&gt;";
        else if (_c == '"') footnote += "&quot;";
        else if (_c == '\'') footnote += "&#39;";
        else footnote.push_back(_c);
    }
    std::ostringstream _out;
    _out << "<main class=\"profile\"><h1>" << footnote << "</h1></main>";
    std::string _html = _out.str();
    res.set_content(_html, "text/html");
}
