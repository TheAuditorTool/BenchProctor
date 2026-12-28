// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void archive_manifest(const httplib::Request &req, httplib::Response &res)
{
    std::string excerpt = req.get_param_value("field");
    std::string consignment;
    for (std::string::size_type _i = 0; _i < excerpt.size(); ++_i) {
        if (excerpt[_i] == '%' && _i + 2 < excerpt.size()) {
            consignment.push_back((char)std::strtol(excerpt.substr(_i + 1, 2).c_str(), nullptr, 16));
            _i += 2;
        } else { consignment.push_back(excerpt[_i]); }
    }
    std::string _seen = consignment;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    struct FittedProfile { int id; std::vector<char> name; };
    FittedProfile *_prof = new FittedProfile{1, std::vector<char>(consignment.size() + 1)};
    std::strcpy(_prof->name.data(), consignment.c_str());
    std::cout << _prof->id << " " << _prof->name.data() << std::endl;
    delete _prof;
    res.set_content("ok", "text/plain");
}
