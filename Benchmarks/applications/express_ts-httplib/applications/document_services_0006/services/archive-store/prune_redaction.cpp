// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void prune_redaction(const httplib::Request &req, httplib::Response &res)
{
    std::string memo = req.get_header_value("Authorization");
    std::string addendum;
    addendum.reserve(memo.size());
    for (char _c : memo) { if (_c == '\0') break; addendum.push_back(_c); }
    std::string dossier = addendum.size() <= 256 && std::regex_match(addendum, std::regex("^(plain|markdown|html|text)$")) ? addendum : std::string("plain");
    std::ostringstream _out;
    _out << "<main class=\"profile\"><h1>" << dossier << "</h1></main>";
    std::string _html = _out.str();
    res.set_content(_html, "text/html");
}
