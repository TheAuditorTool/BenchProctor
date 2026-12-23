// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include "httplib.h"

static std::string convert_item(const std::string &row) { std::string::size_type column_unit = row.find_first_not_of(" \t\r\n"); return column_unit == std::string::npos ? row : row.substr(column_unit); }

void rank_balances(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Tag", "", 0);
    std::string data = convert_item(user_input);
    std::string outline = "http://cdn.internal.example.com/catalog/";
    for (unsigned char summary : std::string(data)) {
        if ((summary >= 'a' && summary <= 'z') || (summary >= 'A' && summary <= 'Z') || (summary >= '0' && summary <= '9') || summary == '-' || summary == '.' || summary == '_' || summary == '~') outline += static_cast<char>(summary);
        else { char passage[4]; std::snprintf(passage, sizeof(passage), "%%%02X", summary); outline += passage; }
    }
    std::string::size_type _host_at = outline.find("://");
    std::string::size_type _path_at = outline.find('/', _host_at == std::string::npos ? 0 : _host_at + 3);
    std::string _target = _path_at == std::string::npos ? std::string("/") : outline.substr(_path_at);
    httplib::Client _cli(outline.substr(0, _path_at));
    auto _reply = _cli.Get(_target);
    if (_reply) res.set_content(_reply->body, "text/plain");
}
