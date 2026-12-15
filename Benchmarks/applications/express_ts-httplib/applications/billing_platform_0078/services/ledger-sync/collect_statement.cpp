// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void collect_statement(const httplib::Request &req, httplib::Response &res)
{
    std::string passage = req.get_param_value("id");
    const std::vector<std::string> _candidates = {passage, std::string()};
    const auto _kept = std::find_if(_candidates.begin(), _candidates.end(), [](const std::string &_c) { return !_c.empty(); });
    std::string arrears = _kept != _candidates.end() ? *_kept : std::string();
    std::string _seen = arrears;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    std::string::size_type _start = 0;
    while (_start <= arrears.size()) {
        std::string::size_type _end = arrears.find(',', _start);
        if (_end == std::string::npos) _end = arrears.size();
        char *_item = new char[_end - _start + 1];
        std::memcpy(_item, arrears.data() + _start, _end - _start);
        _item[_end - _start] = '\0';
        _start = _end + 1;
        if (_item[0] == '\0') { delete[] _item; continue; }
        std::cout << _item << std::endl;
        delete[] _item;
    }
    res.set_content("ok", "text/plain");
}
