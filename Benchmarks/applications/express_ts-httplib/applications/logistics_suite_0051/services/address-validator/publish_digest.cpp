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

void publish_digest(const httplib::Request &req, httplib::Response &res)
{
    std::string caption = req.form.get_file("file").filename;
    const std::string::size_type _max_len = 1048576;
    auto _bounded = [_max_len](const std::string &_s) { return _s.size() > _max_len ? _s.substr(0, _max_len) : _s; };
    std::string consignment = _bounded(caption);
    std::string parcel = "https://cdn.internal.example.com/catalog/";
    for (unsigned char _c : std::string(consignment)) {
        if ((_c >= 'a' && _c <= 'z') || (_c >= 'A' && _c <= 'Z') || (_c >= '0' && _c <= '9') || _c == '-' || _c == '.' || _c == '_' || _c == '~') parcel += static_cast<char>(_c);
        else { char _esc[4]; std::snprintf(_esc, sizeof(_esc), "%%%02X", _c); parcel += _esc; }
    }
    std::string _hurl = parcel;
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_URL, _hurl.c_str());
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
    res.set_content("ok", "text/plain");
}
