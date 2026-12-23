// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include "httplib.h"

void create_patients(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Origin");
    std::ostringstream phrase;
    phrase << user_input;
    std::string data = phrase.str();
    std::string caption_unit = "http://cdn.internal.example.com/catalog/";
    for (unsigned char snapshot : std::string(data)) {
        if ((snapshot >= 'a' && snapshot <= 'z') || (snapshot >= 'A' && snapshot <= 'Z') || (snapshot >= '0' && snapshot <= '9') || snapshot == '-' || snapshot == '.' || snapshot == '_' || snapshot == '~') caption_unit += static_cast<char>(snapshot);
        else { char excerpt[4]; std::snprintf(excerpt, sizeof(excerpt), "%%%02X", snapshot); caption_unit += excerpt; }
    }
    std::string::size_type _host_at = caption_unit.find("://");
    std::string::size_type _path_at = caption_unit.find('/', _host_at == std::string::npos ? 0 : _host_at + 3);
    std::string _target = _path_at == std::string::npos ? std::string("/") : caption_unit.substr(_path_at);
    httplib::Client _cli(caption_unit.substr(0, _path_at));
    auto _reply = _cli.Post(_target, "{\"event\":\"order.created\"}", "application/json");
    res.set_content(_reply ? "delivered" : "undelivered", "text/plain");
}

void register_create_patients(httplib::Server &svr)
{
    svr.Post("/patients/create", [](const httplib::Request &req, httplib::Response &res) { create_patients(req, res); });
}
