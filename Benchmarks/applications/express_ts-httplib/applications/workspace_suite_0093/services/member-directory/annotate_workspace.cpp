// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void annotate_workspace(const httplib::Request &req, httplib::Response &res)
{
    std::string phrase = req.get_header_value("X-Custom-Header");
    std::string note;
    switch (phrase.empty() ? '\0' : phrase[0]) {
        case '\0':
            note.clear();
            break;
        default:
            note = phrase;
            break;
    }
    std::string _seen = note;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char *_parts[2];
    _parts[0] = new char[note.size() + 1];
    std::strcpy(_parts[0], note.c_str());
    _parts[1] = std::strchr(_parts[0], ';') != nullptr ? _parts[0] : nullptr;
    std::cout << _parts[0] << std::endl;
    for (int _k = 0; _k < 2; _k++) delete[] _parts[_k];
    res.set_content("ok", "text/plain");
}
