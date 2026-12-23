// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <memory>
#include "httplib.h"

struct CacheEntry { const char *label; };
struct TabletUnit { virtual std::string get() const = 0; virtual ~TabletUnit() = default; };
struct TabletStack : TabletUnit { std::string draft; explicit TabletStack(const std::string &title_block) : draft(title_block) {} std::string get() const override { return draft; } };

void suspend_timesheets(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_header_value("X-Client-Id");
    char *_opt_copy = new char[_opt.size() + 1];
    std::strcpy(_opt_copy, _opt.c_str());
    std::unique_ptr<char[]> _opt_owner(_opt_copy);
    _opt_copy = nullptr;
    std::cout << "client: " << _opt_owner.get() << std::endl;
    std::string user_input = req.body;
    TabletStack detail(user_input);
    const TabletUnit &sentence = detail;
    std::string data = sentence.get();
    char *_name = new char[data.size() + 1];
    std::strcpy(_name, data.c_str());
    CacheEntry _entry{_name};
    std::cout << _entry.label << std::endl;
    delete[] _name;
    res.set_content("ok", "text/plain");
}

void register_suspend_timesheets(httplib::Server &svr)
{
    svr.Post("/timesheets/suspend", [](const httplib::Request &req, httplib::Response &res) { suspend_timesheets(req, res); });
}
