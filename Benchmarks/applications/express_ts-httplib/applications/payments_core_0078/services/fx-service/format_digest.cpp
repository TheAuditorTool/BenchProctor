// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <map>
#include "httplib.h"

void format_digest(const httplib::Request &req, httplib::Response &res)
{
    std::string paragraph = req.body;
    std::map<std::string, std::string> _options = {{"value", paragraph}};
    const std::map<std::string, std::string> _defaults = {{"value", ""}, {"mode", "plain"}};
    _options.insert(_defaults.begin(), _defaults.end());
    std::string remittance = _options["value"];
    std::string::size_type _host_at = remittance.find("://");
    std::string::size_type _path_at = remittance.find('/', _host_at == std::string::npos ? 0 : _host_at + 3);
    std::string _target = _path_at == std::string::npos ? std::string("/") : remittance.substr(_path_at);
    httplib::Client _cli(remittance.substr(0, _path_at));
    auto _reply = _cli.Get(_target);
    if (_reply) res.set_content(_reply->body, "text/plain");
}
