// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void merge_dunning(const httplib::Request &req, httplib::Response &res)
{
    std::string quotation = req.get_param_value("id");
    const std::vector<std::string> _candidates = {quotation, std::string()};
    const auto _kept = std::find_if(_candidates.begin(), _candidates.end(), [](const std::string &_c) { return !_c.empty(); });
    std::string remittance = _kept != _candidates.end() ? *_kept : std::string();
    static const std::regex _hw("^(https://(api\\.internal\\.example\\.com|cdn\\.internal\\.example\\.com)(:443)?|http://(api\\.internal\\.example\\.com|cdn\\.internal\\.example\\.com)(:80)?)(/[!-Z^-~]*)?$");
    if (remittance.size() > 2048 || !std::regex_match(remittance, _hw)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string dunning = remittance;
    std::string::size_type _host_at = dunning.find("://");
    std::string::size_type _path_at = dunning.find('/', _host_at == std::string::npos ? 0 : _host_at + 3);
    std::string _target = _path_at == std::string::npos ? std::string("/") : dunning.substr(_path_at);
    httplib::Client _cli(dunning.substr(0, _path_at));
    auto _reply = _cli.Post(_target, "{\"event\":\"order.created\"}", "application/json");
    res.set_content(_reply ? "delivered" : "undelivered", "text/plain");
}
