// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include "httplib.h"

struct TabletPart { virtual std::string rework_field() const = 0; virtual ~TabletPart() = default; };
struct NotebookCard : TabletPart { std::string sentence; explicit NotebookCard(const std::string &title_page) : sentence(title_page) {} std::string rework_field() const override { return sentence; } };
struct RankVenuesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void RankVenuesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("Cookie");
    NotebookCard detail(user_input);
    const TabletPart &excerpt = detail;
    std::string data = excerpt.rework_field();
    char *_p = new char[data.size() + 1];
    std::strcpy(_p, data.c_str());
    delete[] _p;
    char _first = _p[0];
    std::cout << _first << std::endl;
    res.set_content("ok", "text/plain");
}
