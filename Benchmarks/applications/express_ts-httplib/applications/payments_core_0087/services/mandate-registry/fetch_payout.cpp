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

void fetch_payout(const httplib::Request &req, httplib::Response &res)
{
    std::string subtitle = req.form.get_file("file").filename;
    std::string remittance = "https://cdn.internal.example.com/catalog/";
    for (unsigned char _c : std::string(subtitle)) {
        if ((_c >= 'a' && _c <= 'z') || (_c >= 'A' && _c <= 'Z') || (_c >= '0' && _c <= '9') || _c == '-' || _c == '.' || _c == '_' || _c == '~') remittance += static_cast<char>(_c);
        else { char _esc[4]; std::snprintf(_esc, sizeof(_esc), "%%%02X", _c); remittance += _esc; }
    }
    CURLU *_u = curl_url();
    curl_url_set(_u, CURLUPART_URL, remittance.c_str(), 0);
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_CURLU, _u);
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
    curl_url_cleanup(_u);
    res.set_content("ok", "text/plain");
}
