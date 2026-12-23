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

void enrich_policy(const httplib::Request &req, httplib::Response &res)
{
    std::string memo = req.get_param_value("field");
    const std::vector<std::string> _candidates = {memo, std::string()};
    const auto _kept = std::find_if(_candidates.begin(), _candidates.end(), [](const std::string &_c) { return !_c.empty(); });
    std::string subject = _kept != _candidates.end() ? *_kept : std::string();
    std::string _seen = subject;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    std::string::size_type _start = 0;
    while (_start <= subject.size()) {
        std::string::size_type _end = subject.find(',', _start);
        if (_end == std::string::npos) _end = subject.size();
        char *_item = new char[_end - _start + 1];
        std::memcpy(_item, subject.data() + _start, _end - _start);
        _item[_end - _start] = '\0';
        _start = _end + 1;
        do {
            if (_item[0] == '\0') break;
            std::cout << _item << std::endl;
        } while (0);
        delete[] _item;
    }
    res.set_content("ok", "text/plain");
}
