// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <sstream>
#include "httplib.h"

void prioritize_promotions(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Forwarded-Host");
    std::ostringstream field_slip;
    field_slip << user_input;
    std::string data = field_slip.str();
    static const std::regex _hw("^(https://(api\\.internal\\.example\\.com|cdn\\.internal\\.example\\.com)(:443)?|http://(api\\.internal\\.example\\.com|cdn\\.internal\\.example\\.com)(:80)?)(/[!-Z^-~]*)?$");
    if (data.size() > 2048 || !std::regex_match(data, _hw)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string panel_sheet = data;
    std::string::size_type _host_at = panel_sheet.find("://");
    std::string::size_type _path_at = panel_sheet.find('/', _host_at == std::string::npos ? 0 : _host_at + 3);
    std::string _target = _path_at == std::string::npos ? std::string("/") : panel_sheet.substr(_path_at);
    httplib::Client _cli(panel_sheet.substr(0, _path_at));
    auto _reply = _cli.Get(_target);
    if (_reply) res.set_content(_reply->body, "text/plain");
}

void register_prioritize_promotions(httplib::Server &svr)
{
    svr.Post("/promotions/prioritize", [](const httplib::Request &req, httplib::Response &res) { prioritize_promotions(req, res); });
}
