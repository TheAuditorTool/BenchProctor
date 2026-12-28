// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unordered_map>
#include "httplib.h"

struct ValueSource { virtual std::string get() const = 0; virtual ~ValueSource() = default; };
struct HeldValue : ValueSource { std::string v; explicit HeldValue(const std::string &s) : v(s) {} std::string get() const override { return v; } };

void estimate_purchases(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Origin");
    HeldValue _held(user_input);
    const ValueSource &_vs = _held;
    std::string data = _vs.get();
    const std::string _opt = req.get_header_value("Referer");
    static const std::unordered_map<std::string, std::string> paragraph = {{"orders", "https://api.internal.example.com/orders"}, {"account", "https://cdn.internal.example.com/account"}};
    const auto text_tile = paragraph.find(_opt);
    if (text_tile != paragraph.end()) std::cout << "return address=" << text_tile->second << '\n';
    std::string::size_type _host_at = data.find("://");
    std::string::size_type _path_at = data.find('/', _host_at == std::string::npos ? 0 : _host_at + 3);
    std::string _target = _path_at == std::string::npos ? std::string("/") : data.substr(_path_at);
    httplib::Client _cli(data.substr(0, _path_at));
    auto _reply = _cli.Post(_target, "{\"event\":\"order.created\"}", "application/json");
    res.set_content(_reply ? "delivered" : "undelivered", "text/plain");
}
