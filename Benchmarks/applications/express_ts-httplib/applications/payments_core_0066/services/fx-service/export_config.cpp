// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <curl/curl.h>
#include "httplib.h"

void export_config(const httplib::Request &req, httplib::Response &res)
{
    std::string headline = req.get_header_value("Referer");
    std::string disbursement;
    for (std::string::size_type _i = 0; _i < headline.size(); ++_i) {
        if (headline[_i] == '%' && _i + 2 < headline.size()) {
            disbursement.push_back((char)std::strtol(headline.substr(_i + 1, 2).c_str(), nullptr, 16));
            _i += 2;
        } else { disbursement.push_back(headline[_i]); }
    }
    std::string ledger = "https://cdn.internal.example.com/catalog/";
    for (unsigned char _c : std::string(disbursement)) {
        if ((_c >= 'a' && _c <= 'z') || (_c >= 'A' && _c <= 'Z') || (_c >= '0' && _c <= '9') || _c == '-' || _c == '.' || _c == '_' || _c == '~') ledger += static_cast<char>(_c);
        else { char _esc[4]; std::snprintf(_esc, sizeof(_esc), "%%%02X", _c); ledger += _esc; }
    }
    CURLU *_u = curl_url();
    curl_url_set(_u, CURLUPART_URL, ledger.c_str(), 0);
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_CURLU, _u);
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
    curl_url_cleanup(_u);
    res.set_content("ok", "text/plain");
}
