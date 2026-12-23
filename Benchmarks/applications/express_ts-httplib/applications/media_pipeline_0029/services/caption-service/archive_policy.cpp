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

void archive_policy(const httplib::Request &req, httplib::Response &res)
{
    std::string phrase = req.get_param_value("id");
    std::string montage;
    switch (phrase.empty() ? '\0' : phrase[0]) {
        case '\0':
            montage.clear();
            break;
        default:
            montage = phrase;
            break;
    }
    std::string _seen = montage;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char *_p = static_cast<char *>(std::malloc(montage.size() + 1));
    if (_p == nullptr) return;
    std::memcpy(_p, montage.c_str(), montage.size() + 1);
    std::size_t _keep = std::strcspn(_p, ";");
    char *_head = static_cast<char *>(std::realloc(_p, _keep));
    if (_head == nullptr) { std::free(_p); return; }
    std::cout.write(_head, static_cast<std::streamsize>(_keep));
    std::cout << std::endl;
    std::free(_head);
    res.set_content("ok", "text/plain");
}
