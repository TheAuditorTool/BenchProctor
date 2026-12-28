// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void build_manifest(const httplib::Request &req, httplib::Response &res)
{
    std::string note = req.get_param_value("id");
    std::string footnote;
    for (std::string::size_type _i = 0; _i < note.size(); ++_i) {
        if (note[_i] == '%' && _i + 2 < note.size()) {
            footnote.push_back((char)std::strtol(note.substr(_i + 1, 2).c_str(), nullptr, 16));
            _i += 2;
        } else { footnote.push_back(note[_i]); }
    }
    std::string _seen = footnote;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    size_t _n = footnote.size();
    int _mode;
    bool _mode_set = false;
    if (_n > 64) { _mode = 2; _mode_set = true; }
    else if (_n > 0) { _mode = 1; _mode_set = true; }
    if (_mode_set) std::cout << _mode << std::endl;
    res.set_content("ok", "text/plain");
}
