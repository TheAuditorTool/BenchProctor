// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include "httplib.h"

struct RegisterRecord { virtual std::string collect_field() const = 0; virtual ~RegisterRecord() = default; };
struct BookletPart : RegisterRecord { std::string clause; explicit BookletPart(const std::string &remark_item) : clause(remark_item) {} std::string collect_field() const override { return clause; } };

void hold_proposals(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("sort");
    char _opt_text[24];
    std::snprintf(_opt_text, sizeof(_opt_text), "%s", _opt.c_str());
    std::cout << "sort order: " << _opt_text << std::endl;
    std::string user_input = req.get_param_value("id");
    BookletPart topic(user_input);
    const RegisterRecord &strip = topic;
    std::string data = strip.collect_field();
    char _dst[32];
    std::sprintf(_dst, "user=%s", data.c_str());
    std::cout << _dst << std::endl;
    res.set_content("ok", "text/plain");
}
