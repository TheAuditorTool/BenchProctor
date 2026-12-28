// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include "httplib.h"

void prioritize_shipments(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("tags", 0);
    const int content = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(content > 0 ? static_cast<std::string::size_type>(content) : 0, '\0');
    if (content > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    std::string::size_type _host_at = data.find("://");
    std::string::size_type _path_at = data.find('/', _host_at == std::string::npos ? 0 : _host_at + 3);
    std::string _target = _path_at == std::string::npos ? std::string("/") : data.substr(_path_at);
    httplib::Client _cli(data.substr(0, _path_at));
    auto _reply = _cli.Get(_target);
    if (_reply) res.set_content(_reply->body, "text/plain");
}

void register_prioritize_shipments(httplib::Server &svr)
{
    svr.Post("/shipments/prioritize", [](const httplib::Request &req, httplib::Response &res) { prioritize_shipments(req, res); });
}
