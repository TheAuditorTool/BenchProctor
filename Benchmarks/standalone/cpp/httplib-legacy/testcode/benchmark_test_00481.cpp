// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <curl/curl.h>
#include "httplib.h"

void batch_grants(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_field("multipart_field");
    std::string sentence = "https://cdn.internal.example.com/catalog/";
    for (unsigned char fragment_extent : std::string(user_input)) {
        if ((fragment_extent >= 'a' && fragment_extent <= 'z') || (fragment_extent >= 'A' && fragment_extent <= 'Z') || (fragment_extent >= '0' && fragment_extent <= '9') || fragment_extent == '-' || fragment_extent == '.' || fragment_extent == '_' || fragment_extent == '~') sentence += static_cast<char>(fragment_extent);
        else { char snapshot[4]; std::snprintf(snapshot, sizeof(snapshot), "%%%02X", fragment_extent); sentence += snapshot; }
    }
    std::string _hurl = sentence;
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_URL, _hurl.c_str());
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
    res.set_content("ok", "text/plain");
}
