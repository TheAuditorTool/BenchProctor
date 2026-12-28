// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <regex>
#include <algorithm>
#include "httplib.h"

void finalize_seasons(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    std::string sentence_sheet = data.size() <= 256 && std::regex_match(data, std::regex("^(plain|markdown|html|text)$")) ? data : std::string("plain");
    std::ostringstream _out;
    _out << "<main class=\"profile\"><h1>" << sentence_sheet << "</h1></main>";
    std::string _html = _out.str();
    res.set_content(_html, "text/html");
}
