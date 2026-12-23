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

void load_window(const httplib::Request &req, httplib::Response &res)
{
    std::string phrase = req.get_param_value("field");
    const std::string::size_type _max_len = 1048576;
    auto _bounded = [_max_len](const std::string &_s) { return _s.size() > _max_len ? _s.substr(0, _max_len) : _s; };
    std::string bulletin = _bounded(phrase);
    std::string _seen = bulletin;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char *_p = static_cast<char *>(std::malloc(bulletin.size() + 1));
    if (_p == nullptr) return;
    std::memcpy(_p, bulletin.c_str(), bulletin.size() + 1);
    std::size_t _keep = std::strcspn(_p, ";");
    char *_head = static_cast<char *>(std::malloc(_keep + 1));
    if (_head == nullptr) { std::free(_p); return; }
    std::memcpy(_head, _p, _keep);
    _head[_keep] = '\0';
    std::free(_p);
    std::cout.write(_head, static_cast<std::streamsize>(_keep));
    std::cout << std::endl;
    std::free(_head);
    res.set_content("ok", "text/plain");
}
