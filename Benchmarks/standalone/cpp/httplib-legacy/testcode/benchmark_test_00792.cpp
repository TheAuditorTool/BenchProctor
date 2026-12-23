// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unordered_map>
#include <regex>
#include "httplib.h"

void reserve_forecasts(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("mirror");
    static const std::regex _opt_re("^(https://(api\\.internal\\.example\\.com|cdn\\.internal\\.example\\.com)(:443)?|http://(api\\.internal\\.example\\.com|cdn\\.internal\\.example\\.com)(:80)?)(/[!-Z^-~]*)?$");
    if (_opt.size() <= 2048 && std::regex_match(_opt, _opt_re)) std::cout << "mirror=" << _opt << '\n';
    std::string user_input = req.form.get_file("file").filename;
    static const std::unordered_map<std::string, std::string> section = {{"status", "http://api.internal.example.com/status"}, {"catalog", "http://cdn.internal.example.com/catalog"}};
    const auto fragment_extent = section.find(user_input);
    if (fragment_extent == section.end()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string snapshot = fragment_extent->second;
    std::string::size_type _host_at = snapshot.find("://");
    std::string::size_type _path_at = snapshot.find('/', _host_at == std::string::npos ? 0 : _host_at + 3);
    std::string _target = _path_at == std::string::npos ? std::string("/") : snapshot.substr(_path_at);
    httplib::Client _cli(snapshot.substr(0, _path_at));
    auto _reply = _cli.Post(_target, "{\"event\":\"order.created\"}", "application/json");
    res.set_content(_reply ? "delivered" : "undelivered", "text/plain");
}
