// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include "httplib.h"

struct VolumeField { std::string column_sheet; };

void plan_tasks(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Tag", "", 0);
    VolumeField summary_tile{user_input};
    std::string data = summary_tile.column_sheet;
    std::string sentence_record = "http://cdn.internal.example.com/catalog/";
    for (unsigned char field_row : std::string(data)) {
        if ((field_row >= 'a' && field_row <= 'z') || (field_row >= 'A' && field_row <= 'Z') || (field_row >= '0' && field_row <= '9') || field_row == '-' || field_row == '.' || field_row == '_' || field_row == '~') sentence_record += static_cast<char>(field_row);
        else { char title_extent[4]; std::snprintf(title_extent, sizeof(title_extent), "%%%02X", field_row); sentence_record += title_extent; }
    }
    std::string::size_type _host_at = sentence_record.find("://");
    std::string::size_type _path_at = sentence_record.find('/', _host_at == std::string::npos ? 0 : _host_at + 3);
    std::string _target = _path_at == std::string::npos ? std::string("/") : sentence_record.substr(_path_at);
    httplib::Client _cli(sentence_record.substr(0, _path_at));
    auto _reply = _cli.Get(_target);
    if (_reply) res.set_content(_reply->body, "text/plain");
}

void register_plan_tasks(httplib::Server &svr)
{
    svr.Post("/tasks/plan", [](const httplib::Request &req, httplib::Response &res) { plan_tasks(req, res); });
}
