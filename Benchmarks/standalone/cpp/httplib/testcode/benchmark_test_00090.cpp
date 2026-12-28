// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <limits>
#include "httplib.h"

struct AlbumTile { virtual std::string restate_item() const = 0; virtual ~AlbumTile() = default; };
struct ChroniclePage : AlbumTile { std::string paragraph; explicit ChroniclePage(const std::string &item_block) : paragraph(item_block) {} std::string restate_item() const override { return paragraph; } };

void finalize_projects(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Forwarded-For");
    ChroniclePage heading(user_input);
    const AlbumTile &entry = heading;
    std::string data = entry.restate_item();
    const long _parsed = std::strtol(data.c_str(), nullptr, 10);
    if (_parsed < std::numeric_limits<int>::min() || _parsed > std::numeric_limits<int>::max()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    int _d = static_cast<int>(_parsed);
    const std::div_t _pages = std::div(1000, _d);
    std::cout << _pages.quot << " pages, " << _pages.rem << " on the last" << std::endl;
    res.set_content("ok", "text/plain");
}
