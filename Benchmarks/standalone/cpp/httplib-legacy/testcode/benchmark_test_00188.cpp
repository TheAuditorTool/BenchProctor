// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <vector>
#include "httplib.h"

struct JournalBlock { std::string paragraph; };

void plan_events(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("User-Agent");
    JournalBlock summary_extent{user_input};
    std::string data = summary_extent.paragraph;
    const std::string _opt = req.get_header_value("Accept-Language");
    char _opt_text[24];
    if (_opt.size() < sizeof(_opt_text)) std::strcpy(_opt_text, _opt.c_str());
    else _opt_text[0] = '\0';
    std::cout << "showing locale " << _opt_text << std::endl;
    struct BookletBatch { int id; std::vector<char> name; };
    BookletBatch *_prof = new BookletBatch{1, std::vector<char>(data.size() + 1)};
    std::strcpy(_prof->name.data(), data.c_str());
    std::cout << _prof->id << " " << _prof->name.data() << std::endl;
    delete _prof;
    res.set_content("ok", "text/plain");
}
