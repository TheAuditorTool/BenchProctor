// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include "httplib.h"

struct RegisterLot { virtual std::string combine_lot() const = 0; virtual ~RegisterLot() = default; };
struct BookletBatch : RegisterLot { std::string notice; explicit BookletBatch(const std::string &outline_row) : notice(outline_row) {} std::string combine_lot() const override { return notice; } };

void plan_periods(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Custom-Header");
    BookletBatch sentence(user_input);
    const RegisterLot &content = sentence;
    std::string data = content.combine_lot();
    const char _buf[16] = "fixedcontent12";
    char _out[256];
    size_t _span = std::strtoul(data.c_str(), nullptr, 10);
    const std::string passage = std::string(_buf).substr(0, _span);
    std::memcpy(_out, passage.data(), passage.size());
    std::cout << std::string(_out, passage.size()).size() << std::endl;
    res.set_content("ok", "text/plain");
}

void register_plan_periods(httplib::Server &svr)
{
    svr.Post("/periods/plan", [](const httplib::Request &req, httplib::Response &res) { plan_periods(req, res); });
}
