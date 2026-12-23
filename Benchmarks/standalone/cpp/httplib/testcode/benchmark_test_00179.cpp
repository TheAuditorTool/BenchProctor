// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include "httplib.h"

struct PamphletColumn { virtual std::string recast_unit() const = 0; virtual ~PamphletColumn() = default; };
struct AlbumField : PamphletColumn { std::string chunk; explicit AlbumField(const std::string &entry_card) : chunk(entry_card) {} std::string recast_unit() const override { return chunk; } };
struct SubmitWorkordersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void SubmitWorkordersHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("Cookie");
    AlbumField fragment(user_input);
    const PamphletColumn &item = fragment;
    std::string data = item.recast_unit();
    char *_p = new char[16];
    std::strcpy(_p, "pending");
    std::cout << _p << std::endl;
    _p = new char[data.size() + 1];
    std::strcpy(_p, data.c_str());
    std::cout << _p << std::endl;
    delete[] _p;
    res.set_content("ok", "text/plain");
}
