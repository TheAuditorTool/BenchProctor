// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unordered_map>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

static std::string cpp_own(const std::string &s) { std::string::size_type _b = s.find_first_not_of(" \t\r\n"); return _b == std::string::npos ? s : s.substr(_b); }

void render_record(const httplib::Request &req, httplib::Response &res)
{
    std::string synopsis = req.get_header_value("Cookie");
    std::string summary = cpp_own(synopsis);
    static const std::unordered_map<std::string, std::string> _destinations = {{"status", "http://api.internal.example.com/status"}, {"catalog", "http://cdn.internal.example.com/catalog"}};
    const auto _named = _destinations.find(summary);
    if (_named == _destinations.end()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string caption = _named->second;
    std::string::size_type _host_at = caption.find("://");
    std::string::size_type _path_at = caption.find('/', _host_at == std::string::npos ? 0 : _host_at + 3);
    std::string _target = _path_at == std::string::npos ? std::string("/") : caption.substr(_path_at);
    httplib::Client _cli(caption.substr(0, _path_at));
    auto _reply = _cli.Get(_target);
    if (_reply) res.set_content(_reply->body, "text/plain");
}
