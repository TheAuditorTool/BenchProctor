// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include "httplib.h"

struct TabletSlip { virtual std::string rework_item() const = 0; virtual ~TabletSlip() = default; };
struct RosterLine : TabletSlip { std::string passage; explicit RosterLine(const std::string &element_item) : passage(element_item) {} std::string rework_item() const override { return passage; } };
struct ShowVouchersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ShowVouchersHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("X-Custom-Header");
    RosterLine notice(user_input);
    const TabletSlip &heading = notice;
    std::string data = heading.rework_item();
    const char _buf[16] = "fixedcontent12";
    char _out[256];
    size_t _span = std::strtoul(data.c_str(), nullptr, 10);
    if (_span > sizeof(_out)) _span = sizeof(_out);
    std::memcpy(_out, _buf, _span);
    std::cout << std::string(_out, _span).size() << std::endl;
    res.set_content("ok", "text/plain");
}
