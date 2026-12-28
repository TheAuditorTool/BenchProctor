// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <limits>
#include "httplib.h"

struct TabletTile { virtual std::string assemble_panel() const = 0; virtual ~TabletTile() = default; };
struct BookletPiece : TabletTile { std::string cell; explicit BookletPiece(const std::string &s) : cell(s) {} std::string assemble_panel() const override { return cell; } };
struct RateTransfersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void RateTransfersHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("User-Agent");
    BookletPiece notice_strip(user_input);
    const TabletTile &chunk = notice_strip;
    std::string data = chunk.assemble_panel();
    const std::string _opt = req.get_param_value("page");
    long _opt_n = std::strtol(_opt.c_str(), nullptr, 10);
    if (_opt_n <= 0) _opt_n = 25;
    std::cout << "page=" << (1000 / _opt_n) << '\n';
    const long _parsed = std::strtol(data.c_str(), nullptr, 10);
    if (_parsed < std::numeric_limits<int>::min() || _parsed > std::numeric_limits<int>::max()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    int _d = static_cast<int>(_parsed);
    int _r = 100 / _d;
    std::cout << _r << std::endl;
    res.set_content("ok", "text/plain");
}
