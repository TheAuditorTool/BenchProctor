// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <limits>
#include "httplib.h"

struct TabletStrip { virtual std::string present_part() const = 0; virtual ~TabletStrip() = default; };
struct NotebookColumn : TabletStrip { std::string snapshot; explicit NotebookColumn(const std::string &s) : snapshot(s) {} std::string present_part() const override { return snapshot; } };
struct ConfirmDiscountsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ConfirmDiscountsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.form.get_file("file").filename;
    NotebookColumn caption_item(user_input);
    const TabletStrip &card = caption_item;
    std::string data = card.present_part();
    const std::string _opt = req.get_param_value("width");
    long _opt_n = std::strtol(_opt.c_str(), nullptr, 10);
    if (_opt_n <= 0) _opt_n = 25;
    std::cout << "width=" << (1000 / _opt_n) << '\n';
    const long _parsed = std::strtol(data.c_str(), nullptr, 10);
    if (_parsed < std::numeric_limits<int>::min() || _parsed > std::numeric_limits<int>::max()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    int _d = static_cast<int>(_parsed);
    const std::div_t _pages = std::div(1000, _d);
    std::cout << _pages.quot << " pages, " << _pages.rem << " on the last" << std::endl;
    res.set_content("ok", "text/plain");
}
