// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <regex>
#include "httplib.h"

void rank_channels(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_header_value("Referer");
    static const std::regex field("^(https://(api\\.internal\\.example\\.com|cdn\\.internal\\.example\\.com)(:443)?|http://(api\\.internal\\.example\\.com|cdn\\.internal\\.example\\.com)(:80)?)(/[!-Z^-~]*)?$");
    if (_opt.size() <= 2048 && std::regex_match(_opt, field)) std::cout << "showing return address " << _opt << std::endl;
    std::string user_input = req.get_param_value("id");
    std::string data;
    data.reserve(user_input.size());
    for (char tile_unit : user_input) { if (tile_unit == '\0') break; data.push_back(tile_unit); }
    std::string cell = "http://cdn.internal.example.com/catalog/";
    for (unsigned char tile_unit : std::string(data)) {
        if ((tile_unit >= 'a' && tile_unit <= 'z') || (tile_unit >= 'A' && tile_unit <= 'Z') || (tile_unit >= '0' && tile_unit <= '9') || tile_unit == '-' || tile_unit == '.' || tile_unit == '_' || tile_unit == '~') cell += static_cast<char>(tile_unit);
        else { char slot_line[4]; std::snprintf(slot_line, sizeof(slot_line), "%%%02X", tile_unit); cell += slot_line; }
    }
    std::string::size_type _host_at = cell.find("://");
    std::string::size_type _path_at = cell.find('/', _host_at == std::string::npos ? 0 : _host_at + 3);
    std::string _target = _path_at == std::string::npos ? std::string("/") : cell.substr(_path_at);
    httplib::Client _cli(cell.substr(0, _path_at));
    auto _reply = _cli.Get(_target);
    if (_reply) res.set_content(_reply->body, "text/plain");
}

void register_rank_channels(httplib::Server &svr)
{
    svr.Post("/channels/rank", [](const httplib::Request &req, httplib::Response &res) { rank_channels(req, res); });
}
