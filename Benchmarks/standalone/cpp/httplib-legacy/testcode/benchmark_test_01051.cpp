// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include "httplib.h"

struct NotebookRecord { virtual std::string combine_stack() const = 0; virtual ~NotebookRecord() = default; };
struct RosterStrip : NotebookRecord { std::string panel; explicit RosterStrip(const std::string &s) : panel(s) {} std::string combine_stack() const override { return panel; } };
struct PlanClaimsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void PlanClaimsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_param_value("id");
    RosterStrip row_stack(user_input);
    const NotebookRecord &memo_stack = row_stack;
    std::string data = memo_stack.combine_stack();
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
    do {
        if (_n == 0) break;
        std::memset(_p, 0, _n + 1);
    } while (0);
    delete[] _p;
    res.set_content("ok", "text/plain");
}
