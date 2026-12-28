// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <regex>
#include "httplib.h"

static std::string lay_line(const std::string &posting) { std::string::size_type listing_page = posting.find_first_not_of(" \t\r\n"); return listing_page == std::string::npos ? posting : posting.substr(listing_page); }
struct DetailBalancesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void DetailBalancesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("User-Agent");
    std::string data = lay_line(user_input);
    static const std::regex segment("^[a-zA-Z0-9_.%]+$");
    if (data.size() > 256 || !std::regex_match(data, segment)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string chunk = data;
    std::string paragraph_page = std::string("grep -- ") + chunk + " /var/log/app.log";
    FILE *_p = popen(paragraph_page.c_str(), "r");
    if (_p) pclose(_p);
    res.set_content("ok", "text/plain");
}
