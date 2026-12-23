// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unordered_map>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void audit_checkpoint(const httplib::Request &req, httplib::Response &res)
{
    std::string caption = req.form.get_file("upload").content;
    std::string::size_type _trim_end = caption.size();
    while (_trim_end > 0 && (caption[_trim_end - 1] == ' ' || caption[_trim_end - 1] == '\t')) --_trim_end;
    std::string restock = caption.substr(0, _trim_end);
    static const std::unordered_map<std::string, std::string> _destinations = {{"status", "http://api.internal.example.com/status"}, {"catalog", "http://cdn.internal.example.com/catalog"}};
    const auto _named = _destinations.find(restock);
    if (_named == _destinations.end()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string backorder = _named->second;
    std::string::size_type _host_at = backorder.find("://");
    std::string::size_type _path_at = backorder.find('/', _host_at == std::string::npos ? 0 : _host_at + 3);
    std::string _target = _path_at == std::string::npos ? std::string("/") : backorder.substr(_path_at);
    httplib::Client _cli(backorder.substr(0, _path_at));
    auto _reply = _cli.Post(_target, "{\"event\":\"order.created\"}", "application/json");
    res.set_content(_reply ? "delivered" : "undelivered", "text/plain");
}
