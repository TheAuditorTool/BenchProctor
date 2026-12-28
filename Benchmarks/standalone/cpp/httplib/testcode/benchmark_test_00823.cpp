// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include "httplib.h"

static std::string lay_block(const std::string &quote) { std::string::size_type block_extent = quote.find_first_not_of(" \t\r\n"); return block_extent == std::string::npos ? quote : quote.substr(block_extent); }
struct RateQuotesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void RateQuotesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    const std::string _opt = req.get_param_value("format");
    char *_opt_copy = new char[_opt.size() + 1];
    std::strcpy(_opt_copy, _opt.c_str());
    do {
        if (_opt_copy[0] == '\0') break;
        std::cout << "format=" << _opt_copy << '\n';
    } while (0);
    delete[] _opt_copy;
    std::string user_input = req.matches[1].str();
    std::string data = lay_block(user_input);
    char *_p = new char[data.size() + 1];
    std::strcpy(_p, data.c_str());
    std::cout << _p << std::endl;
    char *posting = nullptr;
    if (std::strchr(_p, ';') != nullptr) { posting = _p; _p = nullptr; }
    delete[] _p;
    delete[] posting;
    res.set_content("ok", "text/plain");
}
