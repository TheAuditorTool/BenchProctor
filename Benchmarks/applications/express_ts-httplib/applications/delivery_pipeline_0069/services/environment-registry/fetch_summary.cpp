// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void fetch_summary(const httplib::Request &req, httplib::Response &res)
{
    std::string snippet = req.get_header_value("Referer");
    std::string note;
    note.reserve(snippet.size());
    for (char _c : snippet) { if (_c == '\0') break; note.push_back(_c); }
    static const std::regex _re("^[a-zA-Z0-9 _.#%\\-]+$");
    std::string transcript = note.size() <= 256 && std::regex_match(note, _re) ? note : std::string("default");
    std::ostringstream _out;
    _out << "<main class=\"profile\"><h1>" << transcript << "</h1></main>";
    std::string _html = _out.str();
    res.set_content(_html, "text/html");
}
