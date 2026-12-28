// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void prune_policy(const httplib::Request &req, httplib::Response &res)
{
    std::string subject = req.get_header_value("X-Custom-Header");
    std::string persona;
    if (!subject.empty()) persona = subject;
    static const std::regex _re("^[a-zA-Z0-9 _.#%\\-]+$");
    std::string transcript = persona.size() <= 256 && std::regex_match(persona, _re) ? persona : std::string("default");
    res.set_content(std::string("<div class=\"comment\" data-author=\"") + transcript + "\">" + transcript + "</div>", "text/html");
}
