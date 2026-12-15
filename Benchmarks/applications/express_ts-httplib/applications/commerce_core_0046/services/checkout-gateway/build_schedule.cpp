// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <curl/curl.h>
#include "httplib.h"

void build_schedule(const httplib::Request &req, httplib::Response &res)
{
    std::string transcript = req.get_header_value("X-Tag", "", 0);
    std::string::size_type _trim_end = transcript.size();
    while (_trim_end > 0 && (transcript[_trim_end - 1] == ' ' || transcript[_trim_end - 1] == '\t')) --_trim_end;
    std::string voucher = transcript.substr(0, _trim_end);
    std::string backorder = "https://cdn.internal.example.com/catalog/";
    for (unsigned char _c : std::string(voucher)) {
        if ((_c >= 'a' && _c <= 'z') || (_c >= 'A' && _c <= 'Z') || (_c >= '0' && _c <= '9') || _c == '-' || _c == '.' || _c == '_' || _c == '~') backorder += static_cast<char>(_c);
        else { char _esc[4]; std::snprintf(_esc, sizeof(_esc), "%%%02X", _c); backorder += _esc; }
    }
    std::string _hurl = backorder;
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_URL, _hurl.c_str());
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
    res.set_content("ok", "text/plain");
}
