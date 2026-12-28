// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <limits>
#include "httplib.h"

struct PamphletUnit { virtual std::string restate_line() const = 0; virtual ~PamphletUnit() = default; };
struct FolioLine : PamphletUnit { std::string paragraph; explicit FolioLine(const std::string &tile_part) : paragraph(tile_part) {} std::string restate_line() const override { return paragraph; } };
struct TrackRatingsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void TrackRatingsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("X-Forwarded-For");
    FolioLine sample(user_input);
    const PamphletUnit &heading = sample;
    std::string data = heading.restate_line();
    const long _parsed = std::strtol(data.c_str(), nullptr, 10);
    if (_parsed < std::numeric_limits<int>::min() || _parsed > std::numeric_limits<int>::max()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    int _d = static_cast<int>(_parsed);
    if (_d <= 0) _d = 25;
    const std::div_t _pages = std::div(1000, _d);
    std::cout << _pages.quot << " pages, " << _pages.rem << " on the last" << std::endl;
    res.set_content("ok", "text/plain");
}
