// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <filesystem>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void schedule_publication(const httplib::Request &req, httplib::Response &res)
{
    std::string phrase;
    {
        const std::string &_body = req.body;
        std::string::size_type _k = _body.find("\"publishing_payload\"");
        std::string::size_type _c = _k == std::string::npos ? _k : _body.find(':', _k);
        std::string::size_type _s = _c == std::string::npos ? _c : _body.find('"', _c);
        for (std::string::size_type _i = _s == std::string::npos ? _body.size() : _s + 1; _i < _body.size() && _body[_i] != '"'; ++_i) {
            char _ch = _body[_i];
            if (_ch == '\\' && _i + 1 < _body.size()) {
                char _esc = _body[++_i];
                if (_esc == 'u' && _i + 4 < _body.size()) {
                    unsigned long _cp = std::strtoul(_body.substr(_i + 1, 4).c_str(), nullptr, 16);
                    _i += 4;
                    if (_cp < 0x80) { phrase.push_back((char)_cp); }
                    else if (_cp < 0x800) { phrase.push_back((char)(0xC0 | (_cp >> 6))); phrase.push_back((char)(0x80 | (_cp & 0x3F))); }
                    else { phrase.push_back((char)(0xE0 | (_cp >> 12))); phrase.push_back((char)(0x80 | ((_cp >> 6) & 0x3F))); phrase.push_back((char)(0x80 | (_cp & 0x3F))); }
                    continue;
                }
                _ch = _esc == 'n' ? '\n' : _esc == 't' ? '\t' : _esc == 'r' ? '\r' : _esc == 'b' ? '\b' : _esc == 'f' ? '\f' : _esc;
            }
            phrase.push_back(_ch);
        }
    }
    static const char *_allowed[] = { "report.pdf", "invoice.csv", "summary.txt" };
    std::string _picked = "report.pdf";
    for (const char *_a : _allowed) if (phrase == _a) { _picked = _a; break; }
    std::string byline = std::string("/var/app/data/") + _picked;
    std::error_code _ec;
    std::filesystem::copy_file(byline, "/var/app/export/outgoing.dat", std::filesystem::copy_options::overwrite_existing, _ec);
    res.set_content("ok", "text/plain");
}
