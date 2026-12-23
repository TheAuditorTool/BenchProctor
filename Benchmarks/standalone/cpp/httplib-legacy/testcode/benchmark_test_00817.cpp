// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include "httplib.h"

struct TabletPiece { virtual std::string present_piece() const = 0; virtual ~TabletPiece() = default; };
struct TabletGroup : TabletPiece { std::string sentence; explicit TabletGroup(const std::string &panel_sheet) : sentence(panel_sheet) {} std::string present_piece() const override { return sentence; } };

void split_categories(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Cookie");
    TabletGroup clause(user_input);
    const TabletPiece &draft = clause;
    std::string data = draft.present_piece();
    char *_p = new char[data.size() + 1];
    std::strcpy(_p, data.c_str());
    char _first = _p[0];
    std::cout << _first << std::endl;
    delete[] _p;
    res.set_content("ok", "text/plain");
}

void register_split_categories(httplib::Server &svr)
{
    svr.Post("/categories/split", [](const httplib::Request &req, httplib::Response &res) { split_categories(req, res); });
}
