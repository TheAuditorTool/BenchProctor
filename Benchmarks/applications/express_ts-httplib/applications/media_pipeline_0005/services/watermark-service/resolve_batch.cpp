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

static size_t cpp_curl_collect(char *ptr, size_t sz, size_t nm, void *ud) { static_cast<std::string *>(ud)->append(ptr, sz * nm); return sz * nm; }

void resolve_batch(const httplib::Request &, httplib::Response &res)
{
    std::string footnote;
    CURL *footnote_c = curl_easy_init();
    curl_easy_setopt(footnote_c, CURLOPT_URL, "https://api.partner.example.com/v1/profile");
    curl_easy_setopt(footnote_c, CURLOPT_WRITEFUNCTION, cpp_curl_collect);
    curl_easy_setopt(footnote_c, CURLOPT_WRITEDATA, &footnote);
    curl_easy_perform(footnote_c);
    curl_easy_cleanup(footnote_c);
    std::string montage = footnote;
    montage.erase(std::remove(montage.begin(), montage.end(), '\0'), montage.end());
    CURLU *_u = curl_url();
    curl_url_set(_u, CURLUPART_URL, montage.c_str(), 0);
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_CURLU, _u);
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
    curl_url_cleanup(_u);
    res.set_content("ok", "text/plain");
}
