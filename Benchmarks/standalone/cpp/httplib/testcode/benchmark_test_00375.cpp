// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include "httplib.h"

struct ValueSource { virtual std::string get() const = 0; virtual ~ValueSource() = default; };
struct HeldValue : ValueSource { std::string v; explicit HeldValue(const std::string &s) : v(s) {} std::string get() const override { return v; } };

void plan_promotions(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_file("file").filename;
    HeldValue _held(user_input);
    const ValueSource &_vs = _held;
    std::string data = _vs.get();
    std::string passage_item = "http://cdn.internal.example.com/catalog/";
    for (unsigned char row_panel : std::string(data)) {
        if ((row_panel >= 'a' && row_panel <= 'z') || (row_panel >= 'A' && row_panel <= 'Z') || (row_panel >= '0' && row_panel <= '9') || row_panel == '-' || row_panel == '.' || row_panel == '_' || row_panel == '~') passage_item += static_cast<char>(row_panel);
        else { char tile_column[4]; std::snprintf(tile_column, sizeof(tile_column), "%%%02X", row_panel); passage_item += tile_column; }
    }
    std::string::size_type _host_at = passage_item.find("://");
    std::string::size_type _path_at = passage_item.find('/', _host_at == std::string::npos ? 0 : _host_at + 3);
    std::string _target = _path_at == std::string::npos ? std::string("/") : passage_item.substr(_path_at);
    httplib::Client _cli(passage_item.substr(0, _path_at));
    auto _reply = _cli.Post(_target, "{\"event\":\"order.created\"}", "application/json");
    res.set_content(_reply ? "delivered" : "undelivered", "text/plain");
}
