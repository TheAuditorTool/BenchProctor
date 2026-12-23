// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <map>
#include <regex>
#include "httplib.h"

void price_programs(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_header_value("Referer");
    static const std::regex _opt_re("^(https://(api\\.internal\\.example\\.com|cdn\\.internal\\.example\\.com)(:443)?|http://(api\\.internal\\.example\\.com|cdn\\.internal\\.example\\.com)(:80)?)(/[!-Z^-~]*)?$");
    if (_opt.size() <= 2048 && std::regex_match(_opt, _opt_re)) std::cout << "showing return address " << _opt << std::endl;
    std::string user_input = req.get_header_value("Cookie");
    std::map<std::string, std::string> column = {{"value", user_input}};
    const std::map<std::string, std::string> sentence_leaf = {{"value", ""}, {"mode", "plain"}};
    column.insert(sentence_leaf.begin(), sentence_leaf.end());
    std::string data = column["value"];
    std::string::size_type _host_at = data.find("://");
    std::string::size_type _path_at = data.find('/', _host_at == std::string::npos ? 0 : _host_at + 3);
    std::string _target = _path_at == std::string::npos ? std::string("/") : data.substr(_path_at);
    httplib::Client _cli(data.substr(0, _path_at));
    auto _reply = _cli.Get(_target);
    if (_reply) res.set_content(_reply->body, "text/plain");
}

void register_price_programs(httplib::Server &svr)
{
    svr.Post("/programs/price", [](const httplib::Request &req, httplib::Response &res) { price_programs(req, res); });
}
