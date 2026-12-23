// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void merge_index(const httplib::Request &req, httplib::Response &res)
{
    std::string headline = req.get_header_value("X-Tag", "", 0);
    std::string persona;
    if (!headline.empty()) persona = headline;
    std::string handshake = persona.size() <= 256 && std::regex_match(persona, std::regex("^(plain|markdown|html|text)$")) ? persona : std::string("plain");
    res.set_content(std::string("<div class=\"comment\" data-author=\"") + handshake + "\">" + handshake + "</div>", "text/html");
}
