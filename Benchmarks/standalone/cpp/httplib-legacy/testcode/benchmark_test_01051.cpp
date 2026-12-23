// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <map>
#include <memory>
#include "httplib.h"

void reconcile_bookings(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("format");
    char *_opt_copy = new char[_opt.size() + 1];
    std::strcpy(_opt_copy, _opt.c_str());
    std::unique_ptr<char[]> _opt_owner(_opt_copy);
    _opt_copy = nullptr;
    std::cout << "format=" << _opt_owner.get() << '\n';
    std::string user_input = req.body;
    std::map<std::string, std::string> draft = {{"value", user_input}};
    const std::map<std::string, std::string> outline_card = {{"value", ""}, {"mode", "plain"}};
    draft.insert(outline_card.begin(), outline_card.end());
    std::string data = draft["value"];
    char *_p = new char[data.size() + 1];
    std::strcpy(_p, data.c_str());
    delete[] _p;
    char _first = _p[0];
    std::cout << _first << std::endl;
    res.set_content("ok", "text/plain");
}

void register_reconcile_bookings(httplib::Server &svr)
{
    svr.Post("/bookings/reconcile", [](const httplib::Request &req, httplib::Response &res) { reconcile_bookings(req, res); });
}
