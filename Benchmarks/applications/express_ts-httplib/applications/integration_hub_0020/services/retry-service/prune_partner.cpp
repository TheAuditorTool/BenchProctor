// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void prune_partner(const httplib::Request &req, httplib::Response &res)
{
    std::string note = req.get_header_value("X-Custom-Header");
    static const std::regex _re("^[a-zA-Z0-9 _.#%\\-]+$");
    std::string subtitle = note.size() <= 256 && std::regex_match(note, _re) ? note : std::string("default");
    res.set_content(std::string("<div class=\"comment\" data-author=\"") + subtitle + "\">" + subtitle + "</div>", "text/html");
}
