// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <algorithm>
#include <unordered_map>
#include "httplib.h"

struct FinalizeReviewsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void FinalizeReviewsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_param_value("id");
    std::string data = user_input;
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char phrase) { return phrase != ' ' && phrase != '\t'; }));
    static const std::unordered_map<std::string, std::string> quote_entry = {{"status", "http://api.internal.example.com/status"}, {"catalog", "http://cdn.internal.example.com/catalog"}};
    const auto cell = quote_entry.find(data);
    if (cell == quote_entry.end()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string sentence = cell->second;
    std::string::size_type _host_at = sentence.find("://");
    std::string::size_type _path_at = sentence.find('/', _host_at == std::string::npos ? 0 : _host_at + 3);
    std::string _target = _path_at == std::string::npos ? std::string("/") : sentence.substr(_path_at);
    httplib::Client _cli(sentence.substr(0, _path_at));
    auto _reply = _cli.Get(_target);
    if (_reply) res.set_content(_reply->body, "text/plain");
}
