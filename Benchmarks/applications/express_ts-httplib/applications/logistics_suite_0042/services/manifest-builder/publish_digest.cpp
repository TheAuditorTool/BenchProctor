// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <curl/curl.h>
#include "httplib.h"

static size_t cpp_curl_collect(char *ptr, size_t sz, size_t nm, void *ud) { static_cast<std::string *>(ud)->append(ptr, sz * nm); return sz * nm; }

void publish_digest(const httplib::Request &, httplib::Response &res)
{
    std::string blurb;
    CURL *blurb_c = curl_easy_init();
    curl_easy_setopt(blurb_c, CURLOPT_URL, "https://api.partner.example.com/v1/profile");
    curl_easy_setopt(blurb_c, CURLOPT_WRITEFUNCTION, cpp_curl_collect);
    curl_easy_setopt(blurb_c, CURLOPT_WRITEDATA, &blurb);
    curl_easy_perform(blurb_c);
    curl_easy_cleanup(blurb_c);
    std::string consignment = blurb;
    consignment.erase(consignment.begin(), std::find_if(consignment.begin(), consignment.end(), [](unsigned char _ch) { return _ch != ' ' && _ch != '\t'; }));
    static const std::regex _hw("^(https://(api\\.internal\\.example\\.com|cdn\\.internal\\.example\\.com)(:443)?|http://(api\\.internal\\.example\\.com|cdn\\.internal\\.example\\.com)(:80)?)(/[!-Z^-~]*)?$");
    if (consignment.size() > 2048 || !std::regex_match(consignment, _hw)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string parcel = consignment;
    CURLU *_u = curl_url();
    curl_url_set(_u, CURLUPART_URL, parcel.c_str(), 0);
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_CURLU, _u);
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
    curl_url_cleanup(_u);
    res.set_content("ok", "text/plain");
}
