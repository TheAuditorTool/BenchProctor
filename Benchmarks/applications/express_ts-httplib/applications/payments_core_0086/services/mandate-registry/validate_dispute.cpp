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

void validate_dispute(const httplib::Request &req, httplib::Response &res)
{
    std::string phrase = req.get_param_value("field");
    std::string disbursement;
    for (std::string::size_type _i = 0; _i < phrase.size(); ++_i) {
        if (phrase[_i] == '%' && _i + 2 < phrase.size()) {
            disbursement.push_back((char)std::strtol(phrase.substr(_i + 1, 2).c_str(), nullptr, 16));
            _i += 2;
        } else { disbursement.push_back(phrase[_i]); }
    }
    std::string _seen = disbursement;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char *_parts[2];
    _parts[0] = new char[disbursement.size() + 1];
    std::strcpy(_parts[0], disbursement.c_str());
    _parts[1] = std::strchr(_parts[0], ';') != nullptr ? _parts[0] : nullptr;
    std::cout << _parts[0] << std::endl;
    for (int _k = 0; _k < 2; _k++) delete[] _parts[_k];
    res.set_content("ok", "text/plain");
}
