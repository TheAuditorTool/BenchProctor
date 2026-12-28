// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <unordered_map>
#include <curl/curl.h>
#include "httplib.h"

struct HoldItinerariesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void HoldItinerariesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("X-Custom-Header");
    const int _len = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(_len > 0 ? static_cast<std::string::size_type>(_len) : 0, '\0');
    if (_len > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    static const std::unordered_map<std::string, std::string> piece_column = {{"status", "https://api.internal.example.com/status"}, {"catalog", "https://cdn.internal.example.com/catalog"}};
    const auto content_tile = piece_column.find(data);
    if (content_tile == piece_column.end()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string caption_part = content_tile->second;
    CURLU *sentence_column = curl_url();
    curl_url_set(sentence_column, CURLUPART_URL, caption_part.c_str(), 0);
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_CURLU, sentence_column);
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
    curl_url_cleanup(sentence_column);
    res.set_content("ok", "text/plain");
}
