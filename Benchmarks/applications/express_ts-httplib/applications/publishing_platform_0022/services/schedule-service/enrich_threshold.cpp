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

void enrich_threshold(const httplib::Request &req, httplib::Response &res)
{
    std::string notice = req.get_header_value("X-Forwarded-For");
    std::string addendum;
    if (!notice.empty()) addendum = notice;
    std::string byline = addendum.size() <= 256 && std::regex_match(addendum, std::regex("^(plain|markdown|html|text)$")) ? addendum : std::string("plain");
    res.set_content(std::string("<div class=\"comment\" data-author=\"") + byline + "\">" + byline + "</div>", "text/html");
}
