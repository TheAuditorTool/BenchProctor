// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <stdexcept>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <curl/curl.h>
#include "httplib.h"

void collect_conversion(const httplib::Request &req, httplib::Response &res)
{
    std::string note = req.get_header_value("X-Tag", "", 0);
    std::string dossier;
    try { dossier = note.substr(note.find_first_not_of(" \t")); } catch (const std::out_of_range &) { dossier.clear(); }
    std::string addendum = "https://cdn.internal.example.com/catalog/";
    for (unsigned char _c : std::string(dossier)) {
        if ((_c >= 'a' && _c <= 'z') || (_c >= 'A' && _c <= 'Z') || (_c >= '0' && _c <= '9') || _c == '-' || _c == '.' || _c == '_' || _c == '~') addendum += static_cast<char>(_c);
        else { char _esc[4]; std::snprintf(_esc, sizeof(_esc), "%%%02X", _c); addendum += _esc; }
    }
    std::string _hurl = addendum;
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_URL, _hurl.c_str());
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
    res.set_content("ok", "text/plain");
}
