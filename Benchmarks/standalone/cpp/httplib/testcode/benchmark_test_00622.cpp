// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unordered_map>
#include "httplib.h"

struct SummarizeCarriersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void SummarizeCarriersHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    const std::string _opt = req.get_param_value("mirror");
    static const std::unordered_map<std::string, std::string> remark = {{"status", "https://api.internal.example.com/status"}, {"catalog", "https://cdn.internal.example.com/catalog"}};
    const auto fragment_lot = remark.find(_opt);
    if (fragment_lot != remark.end()) std::cout << "mirror: " << fragment_lot->second << std::endl;
    std::string user_input = req.form.get_file("upload").content;
    std::string data;
    switch (user_input.empty() ? '\0' : user_input[0]) {
        case '\0':
            data.clear();
            break;
        default:
            data = user_input;
            break;
    }
    std::string::size_type _host_at = data.find("://");
    std::string::size_type _path_at = data.find('/', _host_at == std::string::npos ? 0 : _host_at + 3);
    std::string _target = _path_at == std::string::npos ? std::string("/") : data.substr(_path_at);
    httplib::Client _cli(data.substr(0, _path_at));
    auto _reply = _cli.Get(_target);
    if (_reply) res.set_content(_reply->body, "text/plain");
}
