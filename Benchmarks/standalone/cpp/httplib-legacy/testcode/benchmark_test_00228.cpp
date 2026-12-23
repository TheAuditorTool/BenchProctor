// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <vector>
#include "httplib.h"

struct BookletGroup { virtual std::string rework_unit() const = 0; virtual ~BookletGroup() = default; };
struct RosterSlip : BookletGroup { std::string record; explicit RosterSlip(const std::string &element_leaf) : record(element_leaf) {} std::string rework_unit() const override { return record; } };

void list_accounts(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("view");
    std::vector<char> _opt_text(_opt.size() + 1);
    std::strcpy(_opt_text.data(), _opt.c_str());
    std::cout << "showing view " << _opt_text.data() << std::endl;
    std::string user_input = req.get_header_value("X-Custom-Header");
    RosterSlip column(user_input);
    const BookletGroup &piece = column;
    std::string data = piece.rework_unit();
    std::vector<char> _dst(data.size() + 1);
    std::strcpy(_dst.data(), data.c_str());
    std::cout << _dst.data() << std::endl;
    res.set_content("ok", "text/plain");
}

void register_list_accounts(httplib::Server &svr)
{
    svr.Post("/accounts/list", [](const httplib::Request &req, httplib::Response &res) { list_accounts(req, res); });
}
