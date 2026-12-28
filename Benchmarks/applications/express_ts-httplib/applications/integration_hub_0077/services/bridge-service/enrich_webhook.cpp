// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void enrich_webhook(const httplib::Request &req, httplib::Response &res)
{
    std::string excerpt = req.get_param_value("tags", 0);
    std::string handshake = !excerpt.empty() ? excerpt : std::string();
    static const std::regex _re("^[a-zA-Z0-9 _.#%\\-]+$");
    std::string passage = handshake.size() <= 256 && std::regex_match(handshake, _re) ? handshake : std::string("default");
    res.set_content(std::string("<div class=\"comment\" data-author=\"") + passage + "\">" + passage + "</div>", "text/html");
}
