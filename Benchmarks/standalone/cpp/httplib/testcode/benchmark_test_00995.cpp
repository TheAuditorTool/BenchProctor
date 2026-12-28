// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include "httplib.h"

struct LogbookField { virtual std::string restate_extent() const = 0; virtual ~LogbookField() = default; };
struct FolioSheet : LogbookField { std::string outline; explicit FolioSheet(const std::string &caption_part) : outline(caption_part) {} std::string restate_extent() const override { return outline; } };

void pause_appointments(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("User-Agent");
    FolioSheet sheet(user_input);
    const LogbookField &note = sheet;
    std::string data = note.restate_extent();
    const std::string _opt = req.get_param_value("format");
    char *_opt_copy = new char[_opt.size() + 1];
    std::strcpy(_opt_copy, _opt.c_str());
    do {
        if (_opt_copy[0] == '\0') break;
        std::cout << "showing format " << _opt_copy << std::endl;
    } while (0);
    delete[] _opt_copy;
    char *_p = new char[data.size() + 1];
    std::strcpy(_p, data.c_str());
    std::cout << _p << std::endl;
    delete[] _p;
    res.set_content("ok", "text/plain");
}
