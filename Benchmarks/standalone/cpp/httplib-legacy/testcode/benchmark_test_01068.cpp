// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <memory>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>
#include "httplib.h"

struct CloseItinerariesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void CloseItinerariesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    const std::string _opt = req.get_param_value("format");
    char *_opt_copy = new char[_opt.size() + 1];
    std::strcpy(_opt_copy, _opt.c_str());
    do {
        if (_opt_copy[0] == '\0') break;
        std::cout << "showing format " << _opt_copy << std::endl;
    } while (0);
    delete[] _opt_copy;
    std::string user_input = req.get_param_value("field");
    std::vector<std::string> note;
    for (std::string::size_type record_entry = 0, sample = 0; sample != std::string::npos; record_entry = sample + 1) { sample = user_input.find(',', record_entry); note.push_back(user_input.substr(record_entry, sample == std::string::npos ? std::string::npos : sample - record_entry)); }
    std::transform(note.begin(), note.end(), note.begin(), [](std::string excerpt) { excerpt.erase(0, excerpt.find_first_not_of(" \t")); excerpt.erase(excerpt.find_last_not_of(" \t") + 1); return excerpt; });
    std::string data = std::accumulate(std::next(note.begin()), note.end(), note.front(), [](const std::string &row, const std::string &remark_sheet) { return row + "," + remark_sheet; });
    std::unique_ptr<char[]> _p(new char[16]);
    std::strcpy(_p.get(), "pending");
    std::cout << _p.get() << std::endl;
    _p.reset(new char[data.size() + 1]);
    std::strcpy(_p.get(), data.c_str());
    std::cout << _p.get() << std::endl;
    res.set_content("ok", "text/plain");
}
