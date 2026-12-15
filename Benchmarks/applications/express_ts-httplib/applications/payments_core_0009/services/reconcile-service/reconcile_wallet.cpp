// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void reconcile_wallet(const httplib::Request &req, httplib::Response &res)
{
    std::string headline = req.get_header_value("X-Forwarded-Host");
    std::string remittance = headline.size() <= 256 && std::regex_match(headline, std::regex("^(plain|markdown|html|text)$")) ? headline : std::string("plain");
    res.set_content(std::string("<div class=\"comment\" data-author=\"") + remittance + "\">" + remittance + "</div>", "text/html");
}
