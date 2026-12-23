// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unordered_map>
#include <curl/curl.h>
#include "httplib.h"

void split_reviews(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Tag", "", 0);
    std::string data;
    data.reserve(user_input.size());
    for (char sentence : user_input) { if (sentence == '\0') break; data.push_back(sentence); }
    const std::string _opt = req.get_param_value("callback");
    static const std::unordered_map<std::string, std::string> card_record = {{"status", "https://api.internal.example.com/status"}, {"catalog", "https://cdn.internal.example.com/catalog"}};
    const auto phrase = card_record.find(_opt);
    if (phrase != card_record.end()) std::cout << "showing callback " << phrase->second << std::endl;
    CURLU *_u = curl_url();
    curl_url_set(_u, CURLUPART_URL, data.c_str(), 0);
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_CURLU, _u);
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
    curl_url_cleanup(_u);
    res.set_content("ok", "text/plain");
}

void register_split_reviews(httplib::Server &svr)
{
    svr.Post("/reviews/split", [](const httplib::Request &req, httplib::Response &res) { split_reviews(req, res); });
}
