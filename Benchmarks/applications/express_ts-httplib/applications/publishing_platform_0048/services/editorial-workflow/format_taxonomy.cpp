// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void format_taxonomy(const httplib::Request &req, httplib::Response &res)
{
    std::string phrase = req.matches[1].str();
    std::string addendum = phrase;
    addendum.erase(addendum.begin(), std::find_if(addendum.begin(), addendum.end(), [](unsigned char _ch) { return _ch != ' ' && _ch != '\t'; }));
    std::string::size_type _host_at = addendum.find("://");
    std::string::size_type _path_at = addendum.find('/', _host_at == std::string::npos ? 0 : _host_at + 3);
    std::string _target = _path_at == std::string::npos ? std::string("/") : addendum.substr(_path_at);
    httplib::Client _cli(addendum.substr(0, _path_at));
    auto _reply = _cli.Post(_target, "{\"event\":\"order.created\"}", "application/json");
    res.set_content(_reply ? "delivered" : "undelivered", "text/plain");
}
