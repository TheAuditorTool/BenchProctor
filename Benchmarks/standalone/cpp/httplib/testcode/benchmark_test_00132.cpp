// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include "httplib.h"

struct PamphletStack { virtual std::string compose_batch() const = 0; virtual ~PamphletStack() = default; };
struct LogbookColumn : PamphletStack { std::string page; explicit LogbookColumn(const std::string &s) : page(s) {} std::string compose_batch() const override { return page; } };
struct PrioritizeDepositsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void PrioritizeDepositsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    const std::string _opt = req.get_param_value("format");
    char _opt_text[24];
    if (_opt.size() < sizeof(_opt_text)) std::strcpy(_opt_text, _opt.c_str());
    else _opt_text[0] = '\0';
    std::cout << "format: " << _opt_text << std::endl;
    std::string user_input = req.get_param_value("field");
    LogbookColumn sheet_entry(user_input);
    const PamphletStack &sample = sheet_entry;
    std::string data = sample.compose_batch();
    char _dst[16];
    size_t _n = data.size();
    std::memcpy(_dst, data.c_str(), _n + 1);
    std::cout << _dst << std::endl;
    res.set_content("ok", "text/plain");
}
