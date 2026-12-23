// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <map>
#include "httplib.h"

void rotate_config(const httplib::Request &req, httplib::Response &res)
{
    std::string snippet = req.form.get_file("file").filename;
    std::map<std::string, std::string> _options = {{"value", snippet}};
    const std::map<std::string, std::string> _defaults = {{"value", ""}, {"mode", "plain"}};
    _options.insert(_defaults.begin(), _defaults.end());
    std::string gauge = _options["value"];
    static const std::regex _hw("^(https://(api\\.internal\\.example\\.com|cdn\\.internal\\.example\\.com)(:443)?|http://(api\\.internal\\.example\\.com|cdn\\.internal\\.example\\.com)(:80)?)(/[!-Z^-~]*)?$");
    if (gauge.size() > 2048 || !std::regex_match(gauge, _hw)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string cohort = gauge;
    std::string::size_type _host_at = cohort.find("://");
    std::string::size_type _path_at = cohort.find('/', _host_at == std::string::npos ? 0 : _host_at + 3);
    std::string _target = _path_at == std::string::npos ? std::string("/") : cohort.substr(_path_at);
    httplib::Client _cli(cohort.substr(0, _path_at));
    auto _reply = _cli.Get(_target);
    if (_reply) res.set_content(_reply->body, "text/plain");
}
