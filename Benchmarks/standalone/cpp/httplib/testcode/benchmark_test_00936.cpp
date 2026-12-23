// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include "httplib.h"

static std::string adapt_block(const std::string &summary) { std::string::size_type entry_row = summary.find_first_not_of(" \t\r\n"); return entry_row == std::string::npos ? summary : summary.substr(entry_row); }
struct DetailAgreementsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void DetailAgreementsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("X-Tag", "", 0);
    std::string data = adapt_block(user_input);
    std::string::size_type _host_at = data.find("://");
    std::string::size_type _path_at = data.find('/', _host_at == std::string::npos ? 0 : _host_at + 3);
    std::string _target = _path_at == std::string::npos ? std::string("/") : data.substr(_path_at);
    httplib::Client _cli(data.substr(0, _path_at));
    auto _reply = _cli.Get(_target);
    if (_reply) res.set_content(_reply->body, "text/plain");
}
