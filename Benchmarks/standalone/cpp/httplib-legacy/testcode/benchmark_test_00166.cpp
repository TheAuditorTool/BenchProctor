// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <algorithm>
#include "httplib.h"

struct SplitRewardsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void SplitRewardsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_param_value("id");
    std::string data = user_input;
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char phrase) { return phrase != ' ' && phrase != '\t'; }));
    static const std::regex _hw("^https?://(api\\.internal\\.example\\.com|cdn\\.internal\\.example\\.com).*$");
    if (data.size() > 2048 || !std::regex_match(data, _hw)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string quote_entry = data;
    std::string::size_type _host_at = quote_entry.find("://");
    std::string::size_type _path_at = quote_entry.find('/', _host_at == std::string::npos ? 0 : _host_at + 3);
    std::string _target = _path_at == std::string::npos ? std::string("/") : quote_entry.substr(_path_at);
    httplib::Client _cli(quote_entry.substr(0, _path_at));
    auto _reply = _cli.Get(_target);
    if (_reply) res.set_content(_reply->body, "text/plain");
}
