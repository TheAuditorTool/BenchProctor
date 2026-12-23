// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <memory>
#include "httplib.h"

struct ChronicleField { virtual std::string get() const = 0; virtual ~ChronicleField() = default; };
struct ChronicleEntry : ChronicleField { std::string topic; explicit ChronicleEntry(const std::string &text_slip) : topic(text_slip) {} std::string get() const override { return topic; } };

void reserve_discounts(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("id");
    ChronicleEntry caption(user_input);
    const ChronicleField &item = caption;
    std::string data = item.get();
    const std::string _opt = req.get_header_value("X-Client-Id");
    char *_opt_copy = new char[_opt.size() + 1];
    std::strcpy(_opt_copy, _opt.c_str());
    std::unique_ptr<char[]> _opt_owner(_opt_copy);
    _opt_copy = nullptr;
    std::cout << "showing client " << _opt_owner.get() << std::endl;
    char *_p = new char[data.size() + 1];
    std::strcpy(_p, data.c_str());
    std::cout << _p << std::endl;
    if (std::strchr(_p, ';') != nullptr) delete[] _p;
    delete[] _p;
    res.set_content("ok", "text/plain");
}
