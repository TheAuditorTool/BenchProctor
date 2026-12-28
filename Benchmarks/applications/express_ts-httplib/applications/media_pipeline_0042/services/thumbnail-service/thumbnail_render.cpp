// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void render_thumbnail(const httplib::Request &req, httplib::Response &res)
{
    std::string preface;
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
                    if (_cp < 0x80) { preface.push_back((char)_cp); }
                    else if (_cp < 0x800) { preface.push_back((char)(0xC0 | (_cp >> 6))); preface.push_back((char)(0x80 | (_cp & 0x3F))); }
                    else { preface.push_back((char)(0xE0 | (_cp >> 12))); preface.push_back((char)(0x80 | ((_cp >> 6) & 0x3F))); preface.push_back((char)(0x80 | (_cp & 0x3F))); }
                    continue;
                }
                _ch = _esc == 'n' ? '\n' : _esc == 't' ? '\t' : _esc == 'r' ? '\r' : _esc == 'b' ? '\b' : _esc == 'f' ? '\f' : _esc;
            }
            preface.push_back(_ch);
        }
    }
    std::string montage = "http://cdn.internal.example.com/catalog/";
    for (unsigned char _c : std::string(preface)) {
        if ((_c >= 'a' && _c <= 'z') || (_c >= 'A' && _c <= 'Z') || (_c >= '0' && _c <= '9') || _c == '-' || _c == '.' || _c == '_' || _c == '~') montage += static_cast<char>(_c);
        else { char _esc[4]; std::snprintf(_esc, sizeof(_esc), "%%%02X", _c); montage += _esc; }
    }
    std::string::size_type _host_at = montage.find("://");
    std::string::size_type _path_at = montage.find('/', _host_at == std::string::npos ? 0 : _host_at + 3);
    std::string _target = _path_at == std::string::npos ? std::string("/") : montage.substr(_path_at);
    httplib::Client _cli(montage.substr(0, _path_at));
    auto _reply = _cli.Post(_target, "{\"event\":\"order.created\"}", "application/json");
    res.set_content(_reply ? "delivered" : "undelivered", "text/plain");
}
