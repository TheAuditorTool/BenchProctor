// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unordered_map>
#include "httplib.h"

void resume_vehicles(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("tags", 0);
    std::string data = user_input.substr(0, 1048576);
    static const std::unordered_map<std::string, std::string> outline = {{"status", "http://api.internal.example.com/status"}, {"catalog", "http://cdn.internal.example.com/catalog"}};
    const auto section_leaf = outline.find(data);
    if (section_leaf == outline.end()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string row = section_leaf->second;
    std::string::size_type _host_at = row.find("://");
    std::string::size_type _path_at = row.find('/', _host_at == std::string::npos ? 0 : _host_at + 3);
    std::string _target = _path_at == std::string::npos ? std::string("/") : row.substr(_path_at);
    httplib::Client _cli(row.substr(0, _path_at));
    auto _reply = _cli.Get(_target);
    if (_reply) res.set_content(_reply->body, "text/plain");
}
