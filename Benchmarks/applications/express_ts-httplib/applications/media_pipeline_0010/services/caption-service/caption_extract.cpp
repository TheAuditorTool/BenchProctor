// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <regex>
#include <fcntl.h>
#include <sys/stat.h>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <sys/sendfile.h>
#include "httplib.h"

void extract_caption(const httplib::Request &req, httplib::Response &res)
{
    std::string summary;
    {
        const std::string &_body = req.body;
        std::string::size_type _k = _body.find("\"media_payload\"");
        std::string::size_type _c = _k == std::string::npos ? _k : _body.find(':', _k);
        std::string::size_type _s = _c == std::string::npos ? _c : _body.find('"', _c);
        for (std::string::size_type _i = _s == std::string::npos ? _body.size() : _s + 1; _i < _body.size() && _body[_i] != '"'; ++_i) {
            char _ch = _body[_i];
            if (_ch == '\\' && _i + 1 < _body.size()) {
                char _esc = _body[++_i];
                if (_esc == 'u' && _i + 4 < _body.size()) {
                    unsigned long _cp = std::strtoul(_body.substr(_i + 1, 4).c_str(), nullptr, 16);
                    _i += 4;
                    if (_cp < 0x80) { summary.push_back((char)_cp); }
                    else if (_cp < 0x800) { summary.push_back((char)(0xC0 | (_cp >> 6))); summary.push_back((char)(0x80 | (_cp & 0x3F))); }
                    else { summary.push_back((char)(0xE0 | (_cp >> 12))); summary.push_back((char)(0x80 | ((_cp >> 6) & 0x3F))); summary.push_back((char)(0x80 | (_cp & 0x3F))); }
                    continue;
                }
                _ch = _esc == 'n' ? '\n' : _esc == 't' ? '\t' : _esc == 'r' ? '\r' : _esc == 'b' ? '\b' : _esc == 'f' ? '\f' : _esc;
            }
            summary.push_back(_ch);
        }
    }
    static const std::regex _re("^[a-zA-Z0-9 _.#~\\-]+$");
    std::string montage = summary.size() <= 256 && std::regex_match(summary, _re) ? summary : std::string("default");
    std::string _path = std::string("/var/app/data/") + montage;
    int _src = open(_path.c_str(), O_RDONLY);
    int _dst = open("/var/app/export/outgoing.dat", O_WRONLY | O_CREAT | O_TRUNC, 0640);
    struct stat _st;
    if (_src >= 0 && _dst >= 0 && fstat(_src, &_st) == 0) sendfile(_dst, _src, nullptr, static_cast<size_t>(_st.st_size));
    if (_src >= 0) close(_src);
    if (_dst >= 0) close(_dst);
    res.set_content("ok", "text/plain");
}
