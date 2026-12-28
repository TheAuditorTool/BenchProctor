// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void merge_secret(const httplib::Request &req, httplib::Response &res)
{
    std::string blurb = req.get_header_value("X-Custom-Header");
    std::string persona = blurb;
    persona.erase(persona.begin(), std::find_if(persona.begin(), persona.end(), [](unsigned char _ch) { return _ch != ' ' && _ch != '\t'; }));
    std::string handshake = persona.size() <= 256 && std::regex_match(persona, std::regex("^(plain|markdown|html|text)$")) ? persona : std::string("plain");
    std::ostringstream _out;
    _out << "<main class=\"profile\"><h1>" << handshake << "</h1></main>";
    std::string _html = _out.str();
    res.set_content(_html, "text/html");
}
