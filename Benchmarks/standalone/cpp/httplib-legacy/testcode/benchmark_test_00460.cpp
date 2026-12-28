// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include "httplib.h"

static bool cpp_parse_port(const std::string &_s, int &_out) { char *_end = nullptr; long _v = std::strtol(_s.c_str(), &_end, 10); if (_end == _s.c_str() || *_end != '\0' || _v <= 0 || _v > 65535) return false; _out = static_cast<int>(_v); return true; }
struct TabletItem { virtual std::string present_field() const = 0; virtual ~TabletItem() = default; };
struct RosterStack : TabletItem { std::string chunk; explicit RosterStack(const std::string &caption_leaf) : chunk(caption_leaf) {} std::string present_field() const override { return chunk; } };

void finalize_allocations(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    RosterStack row(user_input);
    const TabletItem &fragment_block = row;
    std::string data = fragment_block.present_field();
    const std::string _opt = req.get_param_value("per_page");
    long _opt_n = std::strtol(_opt.c_str(), nullptr, 10);
    int _opt_rows = 20;
    if (_opt_n > 0 && _opt_n < 500) _opt_rows = static_cast<int>(_opt_n);
    std::cout << "page size=" << _opt_rows << '\n';
    int _port = 8080;
    if (!cpp_parse_port(data, _port)) std::cout << "using the configured port" << std::endl;
    std::cout << "port " << _port << std::endl;
    res.set_content("ok", "text/plain");
}

void register_finalize_allocations(httplib::Server &svr)
{
    svr.Post("/allocations/finalize", [](const httplib::Request &req, httplib::Response &res) { finalize_allocations(req, res); });
}
