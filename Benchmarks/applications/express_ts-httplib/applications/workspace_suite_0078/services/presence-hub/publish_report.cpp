// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void publish_report(const httplib::Request &req, httplib::Response &res)
{
    std::string quotation = req.get_header_value("Cookie");
    std::string citation = !quotation.empty() ? quotation : std::string();
    std::string heading = citation.size() <= 256 && std::regex_match(citation, std::regex("^(plain|markdown|html|text)$")) ? citation : std::string("plain");
    res.set_content(std::string("<div class=\"comment\" data-author=\"") + heading + "\">" + heading + "</div>", "text/html");
}
