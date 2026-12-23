// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <curl/curl.h>
#include "httplib.h"

void normalize_profile(const httplib::Request &req, httplib::Response &res)
{
    std::string excerpt = req.matches[1].str();
    std::string::size_type _trim_end = excerpt.size();
    while (_trim_end > 0 && (excerpt[_trim_end - 1] == ' ' || excerpt[_trim_end - 1] == '\t')) --_trim_end;
    std::string addendum = excerpt.substr(0, _trim_end);
    std::string byline = "https://cdn.internal.example.com/catalog/";
    for (unsigned char _c : std::string(addendum)) {
        if ((_c >= 'a' && _c <= 'z') || (_c >= 'A' && _c <= 'Z') || (_c >= '0' && _c <= '9') || _c == '-' || _c == '.' || _c == '_' || _c == '~') byline += static_cast<char>(_c);
        else { char _esc[4]; std::snprintf(_esc, sizeof(_esc), "%%%02X", _c); byline += _esc; }
    }
    std::string _hurl = byline;
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_URL, _hurl.c_str());
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
    res.set_content("ok", "text/plain");
}
