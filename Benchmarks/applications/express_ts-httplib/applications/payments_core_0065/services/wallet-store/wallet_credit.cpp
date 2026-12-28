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

void credit_wallet(const httplib::Request &req, httplib::Response &res)
{
    std::string disbursement;
    {
        const std::string &_body = req.body;
        std::string::size_type _k = _body.find("\"payments_payload\"");
        std::string::size_type _c = _k == std::string::npos ? _k : _body.find(':', _k);
        std::string::size_type _s = _c == std::string::npos ? _c : _body.find('"', _c);
        for (std::string::size_type _i = _s == std::string::npos ? _body.size() : _s + 1; _i < _body.size() && _body[_i] != '"'; ++_i) {
            char _ch = _body[_i];
            if (_ch == '\\' && _i + 1 < _body.size()) {
                char _esc = _body[++_i];
                if (_esc == 'u' && _i + 4 < _body.size()) {
                    unsigned long _cp = std::strtoul(_body.substr(_i + 1, 4).c_str(), nullptr, 16);
                    _i += 4;
                    if (_cp < 0x80) { disbursement.push_back((char)_cp); }
                    else if (_cp < 0x800) { disbursement.push_back((char)(0xC0 | (_cp >> 6))); disbursement.push_back((char)(0x80 | (_cp & 0x3F))); }
                    else { disbursement.push_back((char)(0xE0 | (_cp >> 12))); disbursement.push_back((char)(0x80 | ((_cp >> 6) & 0x3F))); disbursement.push_back((char)(0x80 | (_cp & 0x3F))); }
                    continue;
                }
                _ch = _esc == 'n' ? '\n' : _esc == 't' ? '\t' : _esc == 'r' ? '\r' : _esc == 'b' ? '\b' : _esc == 'f' ? '\f' : _esc;
            }
            disbursement.push_back(_ch);
        }
    }
    std::string _seen = disbursement;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    std::string::size_type _start = 0;
    while (_start <= disbursement.size()) {
        std::string::size_type _end = disbursement.find(',', _start);
        if (_end == std::string::npos) _end = disbursement.size();
        char *_item = new char[_end - _start + 1];
        std::memcpy(_item, disbursement.data() + _start, _end - _start);
        _item[_end - _start] = '\0';
        _start = _end + 1;
        if (_item[0] != '\0') { std::cout << _item << std::endl; delete[] _item; }
    }
    res.set_content("ok", "text/plain");
}
