// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <memory>
#include "httplib.h"

struct CacheEntry { const char *label; };
struct TabletLeaf { virtual std::string get() const = 0; virtual ~TabletLeaf() = default; };
struct RosterSheet : TabletLeaf { std::string excerpt; explicit RosterSheet(const std::string &tile_item) : excerpt(tile_item) {} std::string get() const override { return excerpt; } };

void hold_units(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_header_value("X-Client-Id");
    char *_opt_copy = new char[_opt.size() + 1];
    std::strcpy(_opt_copy, _opt.c_str());
    std::unique_ptr<char[]> _opt_owner(_opt_copy);
    _opt_copy = nullptr;
    std::cout << "client: " << _opt_owner.get() << std::endl;
    std::string user_input = req.body;
    RosterSheet draft(user_input);
    const TabletLeaf &piece = draft;
    std::string data = piece.get();
    char *_name = new char[data.size() + 1];
    std::strcpy(_name, data.c_str());
    CacheEntry _entry{_name};
    delete[] _name;
    std::cout << _entry.label << std::endl;
    res.set_content("ok", "text/plain");
}
