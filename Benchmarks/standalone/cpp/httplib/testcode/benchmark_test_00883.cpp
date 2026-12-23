// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <algorithm>
#include <curl/curl.h>
#include "httplib.h"

struct ArchivePackagesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ArchivePackagesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    const std::string _opt = req.get_param_value("mirror");
    std::string summary = "https://cdn.internal.example.com/catalog/";
    for (unsigned char note_card : _opt) {
        if ((note_card >= 'a' && note_card <= 'z') || (note_card >= 'A' && note_card <= 'Z') || (note_card >= '0' && note_card <= '9') || note_card == '-' || note_card == '.' || note_card == '_' || note_card == '~') summary += static_cast<char>(note_card);
        else { char outline[4]; std::snprintf(outline, sizeof(outline), "%%%02X", note_card); summary += outline; }
    }
    std::cout << "mirror=" << summary << '\n';
    std::string user_input = req.get_header_value("Cookie");
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    CURLU *row = curl_url();
    curl_url_set(row, CURLUPART_URL, data.c_str(), 0);
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_CURLU, row);
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
    curl_url_cleanup(row);
    res.set_content("ok", "text/plain");
}
