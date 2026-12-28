// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include "httplib.h"

struct BookletBlock { virtual std::string collect_page() const = 0; virtual ~BookletBlock() = default; };
struct TabletLine : BookletBlock { std::string entry; explicit TabletLine(const std::string &s) : entry(s) {} std::string collect_page() const override { return entry; } };
struct ShowShiftsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ShowShiftsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_param_value("id");
    TabletLine block_leaf(user_input);
    const BookletBlock &tile = block_leaf;
    std::string data = tile.collect_page();
    const std::string _opt = req.get_param_value("format");
    char *_opt_copy = new char[_opt.size() + 1];
    std::strcpy(_opt_copy, _opt.c_str());
    std::cout << "format=" << _opt_copy << '\n';
    delete[] _opt_copy;
    _opt_copy = nullptr;
    size_t _n = data.size();
    char *_p = new char[_n + 1];
    std::memcpy(_p, data.c_str(), _n + 1);
    std::cout << _p << std::endl;
    delete[] _p;
    std::memset(_p, 0, _n + 1);
    res.set_content("ok", "text/plain");
}
