// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void archive_bundle(const httplib::Request &req, httplib::Response &res)
{
    std::string phrase = req.get_header_value("X-Tag", "", 0);
    std::string memo = phrase.size() <= 256 && std::regex_match(phrase, std::regex("^(plain|markdown|html|text)$")) ? phrase : std::string("plain");
    std::ostringstream _out;
    _out << "<main class=\"profile\"><h1>" << memo << "</h1></main>";
    std::string _html = _out.str();
    res.set_content(_html, "text/html");
}
