// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

struct Payload { std::string value; };

void audit_index(const httplib::Request &req, httplib::Response &res)
{
    std::string heading = req.get_header_value("Cookie");
    Payload _pd{heading};
    std::string backorder = _pd.value;
    std::string::size_type _host_at = backorder.find("://");
    std::string::size_type _path_at = backorder.find('/', _host_at == std::string::npos ? 0 : _host_at + 3);
    std::string _target = _path_at == std::string::npos ? std::string("/") : backorder.substr(_path_at);
    httplib::Client _cli(backorder.substr(0, _path_at));
    auto _reply = _cli.Get(_target);
    if (_reply) res.set_content(_reply->body, "text/plain");
}
