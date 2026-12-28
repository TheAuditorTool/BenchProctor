// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unordered_map>
#include "httplib.h"

struct ValueSource { virtual std::string get() const = 0; virtual ~ValueSource() = default; };
struct HeldValue : ValueSource { std::string v; explicit HeldValue(const std::string &s) : v(s) {} std::string get() const override { return v; } };

void cancel_enrollments(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Origin");
    HeldValue _held(user_input);
    const ValueSource &_vs = _held;
    std::string data = _vs.get();
    const std::string _opt = req.get_header_value("Referer");
    static const std::unordered_map<std::string, std::string> snapshot = {{"orders", "https://api.internal.example.com/orders"}, {"account", "https://cdn.internal.example.com/account"}};
    const auto topic_panel = snapshot.find(_opt);
    if (topic_panel != snapshot.end()) std::cout << "return address=" << topic_panel->second << '\n';
    static const std::unordered_map<std::string, std::string> slot_item = {{"status", "http://api.internal.example.com/status"}, {"catalog", "http://cdn.internal.example.com/catalog"}};
    const auto summary_part = slot_item.find(data);
    if (summary_part == slot_item.end()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string text_lot = summary_part->second;
    std::string::size_type _host_at = text_lot.find("://");
    std::string::size_type _path_at = text_lot.find('/', _host_at == std::string::npos ? 0 : _host_at + 3);
    std::string _target = _path_at == std::string::npos ? std::string("/") : text_lot.substr(_path_at);
    httplib::Client _cli(text_lot.substr(0, _path_at));
    auto _reply = _cli.Post(_target, "{\"event\":\"order.created\"}", "application/json");
    res.set_content(_reply ? "delivered" : "undelivered", "text/plain");
}

void register_cancel_enrollments(httplib::Server &svr)
{
    svr.Post("/enrollments/cancel", [](const httplib::Request &req, httplib::Response &res) { cancel_enrollments(req, res); });
}
