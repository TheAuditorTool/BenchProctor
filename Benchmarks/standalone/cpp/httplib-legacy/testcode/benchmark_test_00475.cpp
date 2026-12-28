// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include "httplib.h"

struct BookletLot { std::string paragraph; };

void finalize_receipts(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("sort");
    char _opt_text[24];
    if (_opt.size() < sizeof(_opt_text)) std::strcpy(_opt_text, _opt.c_str());
    else _opt_text[0] = '\0';
    std::cout << "sort order: " << _opt_text << std::endl;
    std::string user_input = req.matches[1].str();
    BookletLot title_unit{user_input};
    std::string data = title_unit.paragraph;
    char *_dst = new char[data.size() + 1];
    std::string::size_type _k = 0;
    for (; _k < data.size(); ++_k) _dst[_k] = data[_k];
    _dst[_k] = '\0';
    std::cout << _dst << std::endl;
    delete[] _dst;
    res.set_content("ok", "text/plain");
}

void register_finalize_receipts(httplib::Server &svr)
{
    svr.Post("/receipts/finalize/(.+)", [](const httplib::Request &req, httplib::Response &res) { finalize_receipts(req, res); });
}
