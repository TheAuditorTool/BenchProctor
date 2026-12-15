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

struct Payload { std::string value; };

void enrich_tenant(const httplib::Request &req, httplib::Response &res)
{
    std::string subject = req.body;
    Payload _pd{subject};
    std::string persona = _pd.value;
    std::string handshake = "https://cdn.internal.example.com/catalog/";
    for (unsigned char _c : std::string(persona)) {
        if ((_c >= 'a' && _c <= 'z') || (_c >= 'A' && _c <= 'Z') || (_c >= '0' && _c <= '9') || _c == '-' || _c == '.' || _c == '_' || _c == '~') handshake += static_cast<char>(_c);
        else { char _esc[4]; std::snprintf(_esc, sizeof(_esc), "%%%02X", _c); handshake += _esc; }
    }
    std::string _hurl = handshake;
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_URL, _hurl.c_str());
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
    res.set_content("ok", "text/plain");
}
