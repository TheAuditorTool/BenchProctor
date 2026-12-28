// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <unistd.h>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void compact_schedule(const httplib::Request &req, httplib::Response &res)
{
    std::string notice = req.get_param_value("id");
    std::string disbursement;
    for (std::string::size_type _i = 0; _i < notice.size(); ++_i) {
        if (notice[_i] == '%' && _i + 2 < notice.size()) {
            disbursement.push_back((char)std::strtol(notice.substr(_i + 1, 2).c_str(), nullptr, 16));
            _i += 2;
        } else { disbursement.push_back(notice[_i]); }
    }
    std::string _seen = disbursement;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char *_p = static_cast<char *>(std::malloc(disbursement.size() + 1));
    if (_p == nullptr) return;
    std::memcpy(_p, disbursement.c_str(), disbursement.size() + 1);
    std::size_t _keep = std::strcspn(_p, ";");
    if (_keep == 0) { std::free(_p); return; }
    char *_head = static_cast<char *>(std::realloc(_p, _keep));
    if (_head == nullptr) { std::free(_p); return; }
    std::cout.write(_head, static_cast<std::streamsize>(_keep));
    std::cout << std::endl;
    std::free(_head);
    res.set_content("ok", "text/plain");
}
