// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <memory>
#include "httplib.h"

struct MergeItinerariesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void MergeItinerariesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    const std::string _opt = req.get_param_value("sort");
    char *_opt_copy = new char[_opt.size() + 1];
    std::strcpy(_opt_copy, _opt.c_str());
    std::cout << "sort order: " << _opt_copy << std::endl;
    delete[] _opt_copy;
    std::string user_input = req.body;
    std::string data = user_input;
    const std::string note = "\"value\":\"";
    const std::string::size_type page_record = user_input.find(note);
    if (!user_input.empty() && user_input[0] == '{' && page_record != std::string::npos) {
        data.clear();
        for (std::string::size_type excerpt = page_record + note.size(); excerpt < user_input.size() && user_input[excerpt] != '"'; ++excerpt) {
            char part_stack = user_input[excerpt];
            if (part_stack == '\\' && excerpt + 1 < user_input.size()) {
                part_stack = user_input[++excerpt];
                part_stack = part_stack == 'n' ? '\n' : part_stack == 't' ? '\t' : part_stack == 'r' ? '\r' : part_stack;
            }
            data.push_back(part_stack);
        }
    }
    std::unique_ptr<char[]> _p(new char[data.size() + 1]);
    std::strcpy(_p.get(), data.c_str());
    std::cout << _p.get() << std::endl;
    res.set_content("ok", "text/plain");
}
