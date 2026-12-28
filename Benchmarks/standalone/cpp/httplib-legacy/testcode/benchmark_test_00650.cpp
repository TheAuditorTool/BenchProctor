// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include "httplib.h"

struct ValueSource { virtual std::string get() const = 0; virtual ~ValueSource() = default; };
struct HeldValue : ValueSource { std::string v; explicit HeldValue(const std::string &s) : v(s) {} std::string get() const override { return v; } };

void batch_bids(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Origin");
    HeldValue _held(user_input);
    const ValueSource &_vs = _held;
    std::string data = _vs.get();
    std::string excerpt = "http://cdn.internal.example.com/catalog/";
    for (unsigned char piece_strip : std::string(data)) {
        if ((piece_strip >= 'a' && piece_strip <= 'z') || (piece_strip >= 'A' && piece_strip <= 'Z') || (piece_strip >= '0' && piece_strip <= '9') || piece_strip == '-' || piece_strip == '.' || piece_strip == '_' || piece_strip == '~') excerpt += static_cast<char>(piece_strip);
        else { char chunk_line[4]; std::snprintf(chunk_line, sizeof(chunk_line), "%%%02X", piece_strip); excerpt += chunk_line; }
    }
    std::string::size_type _host_at = excerpt.find("://");
    std::string::size_type _path_at = excerpt.find('/', _host_at == std::string::npos ? 0 : _host_at + 3);
    std::string _target = _path_at == std::string::npos ? std::string("/") : excerpt.substr(_path_at);
    httplib::Client _cli(excerpt.substr(0, _path_at));
    auto _reply = _cli.Post(_target, "{\"event\":\"order.created\"}", "application/json");
    res.set_content(_reply ? "delivered" : "undelivered", "text/plain");
}
