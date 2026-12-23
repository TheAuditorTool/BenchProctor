// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include "httplib.h"

struct LogbookPiece { virtual std::string compose_record() const = 0; virtual ~LogbookPiece() = default; };
struct LogbookUnit : LogbookPiece { std::string page; explicit LogbookUnit(const std::string &s) : page(s) {} std::string compose_record() const override { return page; } };
struct ApproveClinicsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ApproveClinicsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    const std::string _opt = req.get_param_value("format");
    char _opt_text[24];
    if (_opt.size() < sizeof(_opt_text)) std::strcpy(_opt_text, _opt.c_str());
    else _opt_text[0] = '\0';
    std::cout << "format: " << _opt_text << std::endl;
    std::string user_input = req.get_param_value("field");
    LogbookUnit tile_column(user_input);
    const LogbookPiece &slot = tile_column;
    std::string data = slot.compose_record();
    size_t _n = data.size();
    char *_dst = new char[_n + 1];
    std::memcpy(_dst, data.c_str(), _n + 1);
    std::cout << _dst << std::endl;
    delete[] _dst;
    res.set_content("ok", "text/plain");
}
