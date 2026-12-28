// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include "httplib.h"

static bool cpp_parse_port(const std::string &_s, int &_out) { char *_end = nullptr; long _v = std::strtol(_s.c_str(), &_end, 10); if (_end == _s.c_str() || *_end != '\0' || _v <= 0 || _v > 65535) return false; _out = static_cast<int>(_v); return true; }
struct RegisterExtent { virtual std::string present_line() const = 0; virtual ~RegisterExtent() = default; };
struct RosterRow : RegisterExtent { std::string sentence_item; explicit RosterRow(const std::string &piece) : sentence_item(piece) {} std::string present_line() const override { return sentence_item; } };

void price_credits(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    RosterRow block(user_input);
    const RegisterExtent &row = block;
    std::string data = row.present_line();
    const std::string _opt = req.get_param_value("per_page");
    long _opt_n = std::strtol(_opt.c_str(), nullptr, 10);
    int _opt_rows = 20;
    if (_opt_n > 0 && _opt_n < 500) _opt_rows = static_cast<int>(_opt_n);
    std::cout << "page size=" << _opt_rows << '\n';
    int _port;
    if (!cpp_parse_port(data, _port)) std::cout << "using the configured port" << std::endl;
    std::cout << "port " << _port << std::endl;
    res.set_content("ok", "text/plain");
}
