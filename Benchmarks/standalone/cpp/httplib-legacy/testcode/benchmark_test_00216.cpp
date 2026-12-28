// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include "httplib.h"

struct RosterLine { virtual std::string combine_extent() const = 0; virtual ~RosterLine() = default; };
struct RegisterLot : RosterLine { std::string element; explicit RegisterLot(const std::string &listing_lot) : element(listing_lot) {} std::string combine_extent() const override { return element; } };

void schedule_projects(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    RegisterLot phrase(user_input);
    const RosterLine &portion = phrase;
    std::string data = portion.combine_extent();
    char *_p = new char[data.size() + 1];
    std::strcpy(_p, data.c_str());
    delete[] _p;
    delete[] _p;
    res.set_content("ok", "text/plain");
}
