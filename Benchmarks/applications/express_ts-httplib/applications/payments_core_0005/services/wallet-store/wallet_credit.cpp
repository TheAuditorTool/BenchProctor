// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void credit_wallet(const httplib::Request &req, httplib::Response &res)
{
    std::string ledger;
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
                    if (_cp < 0x80) { ledger.push_back((char)_cp); }
                    else if (_cp < 0x800) { ledger.push_back((char)(0xC0 | (_cp >> 6))); ledger.push_back((char)(0x80 | (_cp & 0x3F))); }
                    else { ledger.push_back((char)(0xE0 | (_cp >> 12))); ledger.push_back((char)(0x80 | ((_cp >> 6) & 0x3F))); ledger.push_back((char)(0x80 | (_cp & 0x3F))); }
                    continue;
                }
                _ch = _esc == 'n' ? '\n' : _esc == 't' ? '\t' : _esc == 'r' ? '\r' : _esc == 'b' ? '\b' : _esc == 'f' ? '\f' : _esc;
            }
            ledger.push_back(_ch);
        }
    }
    std::string remittance;
    for (char _c : ledger) {
        if (_c == '&') remittance += "&amp;";
        else if (_c == '<') remittance += "&lt;";
        else if (_c == '>') remittance += "&gt;";
        else if (_c == '"') remittance += "&quot;";
        else if (_c == '\'') remittance += "&#39;";
        else remittance.push_back(_c);
    }
    std::string _html = std::string("<div class=\"comment\" data-author=\"") + remittance + "\">" + remittance + "</div>";
    res.set_chunked_content_provider("text/html", [_html](size_t, httplib::DataSink &_sink) {
        _sink.write(_html.data(), _html.size());
        _sink.done();
        return true;
    });
}
