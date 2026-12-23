// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include "httplib.h"

void close_menus(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("mirror");
    static const std::regex _opt_re("^(https://(api\\.internal\\.example\\.com|cdn\\.internal\\.example\\.com)(:443)?|http://(api\\.internal\\.example\\.com|cdn\\.internal\\.example\\.com)(:80)?)(/[!-Z^-~]*)?$");
    if (_opt.size() <= 2048 && std::regex_match(_opt, _opt_re)) std::cout << "mirror=" << _opt << '\n';
    std::string user_input = req.form.get_file("file").filename;
    std::string::size_type _host_at = user_input.find("://");
    std::string::size_type _path_at = user_input.find('/', _host_at == std::string::npos ? 0 : _host_at + 3);
    std::string _target = _path_at == std::string::npos ? std::string("/") : user_input.substr(_path_at);
    httplib::Client _cli(user_input.substr(0, _path_at));
    auto _reply = _cli.Post(_target, "{\"event\":\"order.created\"}", "application/json");
    res.set_content(_reply ? "delivered" : "undelivered", "text/plain");
}
