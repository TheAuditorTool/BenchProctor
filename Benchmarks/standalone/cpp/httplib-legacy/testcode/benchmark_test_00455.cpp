// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <unordered_map>
#include <curl/curl.h>
#include "httplib.h"

struct SettleWarehousesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void SettleWarehousesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("X-Tag", "", 0);
    std::string data;
    data.reserve(user_input.size());
    for (char snapshot : user_input) { if (snapshot == '\0') break; data.push_back(snapshot); }
    const std::string _opt = req.get_param_value("callback");
    static const std::unordered_map<std::string, std::string> phrase_batch = {{"status", "https://api.internal.example.com/status"}, {"catalog", "https://cdn.internal.example.com/catalog"}};
    const auto cell = phrase_batch.find(_opt);
    if (cell != phrase_batch.end()) std::cout << "showing callback " << cell->second << std::endl;
    std::string excerpt = "https://cdn.internal.example.com/catalog/";
    for (unsigned char snapshot : std::string(data)) {
        if ((snapshot >= 'a' && snapshot <= 'z') || (snapshot >= 'A' && snapshot <= 'Z') || (snapshot >= '0' && snapshot <= '9') || snapshot == '-' || snapshot == '.' || snapshot == '_' || snapshot == '~') excerpt += static_cast<char>(snapshot);
        else { char sentence[4]; std::snprintf(sentence, sizeof(sentence), "%%%02X", snapshot); excerpt += sentence; }
    }
    CURLU *_u = curl_url();
    curl_url_set(_u, CURLUPART_URL, excerpt.c_str(), 0);
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_CURLU, _u);
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
    curl_url_cleanup(_u);
    res.set_content("ok", "text/plain");
}
