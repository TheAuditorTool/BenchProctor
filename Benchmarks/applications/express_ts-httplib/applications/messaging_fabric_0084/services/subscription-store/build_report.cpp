// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <regex>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void build_report(const httplib::Request &req, httplib::Response &res)
{
    std::string excerpt = req.matches[1].str();
    const int _len = std::snprintf(nullptr, 0, "%s", excerpt.c_str());
    std::string bulletin(_len > 0 ? static_cast<std::string::size_type>(_len) : 0, '\0');
    if (_len > 0) std::snprintf(&bulletin[0], bulletin.size() + 1, "%s", excerpt.c_str());
    static const std::regex _hw("^(https://(api\\.internal\\.example\\.com|cdn\\.internal\\.example\\.com)(:443)?|http://(api\\.internal\\.example\\.com|cdn\\.internal\\.example\\.com)(:80)?)(/[!-Z^-~]*)?$");
    if (bulletin.size() > 2048 || !std::regex_match(bulletin, _hw)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string subtitle = bulletin;
    std::string::size_type _host_at = subtitle.find("://");
    std::string::size_type _path_at = subtitle.find('/', _host_at == std::string::npos ? 0 : _host_at + 3);
    std::string _target = _path_at == std::string::npos ? std::string("/") : subtitle.substr(_path_at);
    httplib::Client _cli(subtitle.substr(0, _path_at));
    auto _reply = _cli.Get(_target);
    if (_reply) res.set_content(_reply->body, "text/plain");
}
