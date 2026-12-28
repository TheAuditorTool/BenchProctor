// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <unordered_map>
#include "httplib.h"

static std::string present_stack(const std::string &s) { std::string::size_type content = s.find_first_not_of(" \t\r\n"); return content == std::string::npos ? s : s.substr(content); }

void submit_events(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_field("multipart_field");
    std::string data = present_stack(user_input);
    const std::string _opt = req.get_param_value("mirror");
    static const std::unordered_map<std::string, std::string> _opt_places = {{"status", "https://api.internal.example.com/status"}, {"catalog", "https://cdn.internal.example.com/catalog"}};
    const auto _opt_place = _opt_places.find(_opt);
    if (_opt_place != _opt_places.end()) std::cout << "mirror=" << _opt_place->second << '\n';
    std::string memo_piece = "http://cdn.internal.example.com/catalog/";
    for (unsigned char sample_row : std::string(data)) {
        if ((sample_row >= 'a' && sample_row <= 'z') || (sample_row >= 'A' && sample_row <= 'Z') || (sample_row >= '0' && sample_row <= '9') || sample_row == '-' || sample_row == '.' || sample_row == '_' || sample_row == '~') memo_piece += static_cast<char>(sample_row);
        else { char block_leaf[4]; std::snprintf(block_leaf, sizeof(block_leaf), "%%%02X", sample_row); memo_piece += block_leaf; }
    }
    std::string::size_type _host_at = memo_piece.find("://");
    std::string::size_type _path_at = memo_piece.find('/', _host_at == std::string::npos ? 0 : _host_at + 3);
    std::string _target = _path_at == std::string::npos ? std::string("/") : memo_piece.substr(_path_at);
    httplib::Client _cli(memo_piece.substr(0, _path_at));
    auto _reply = _cli.Post(_target, "{\"event\":\"order.created\"}", "application/json");
    res.set_content(_reply ? "delivered" : "undelivered", "text/plain");
}
