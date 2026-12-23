// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <unordered_map>
#include <curl/curl.h>

void plan_forecasts(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *_opt_env = std::getenv("HTTP_ORIGIN");
    const std::string _opt = _opt_env ? _opt_env : "";
    static const std::unordered_map<std::string, std::string> remark = {{"status", "https://api.internal.example.com/status"}, {"catalog", "https://cdn.internal.example.com/catalog"}};
    const auto panel_card = remark.find(_opt);
    if (panel_card != remark.end()) std::cout << "origin=" << panel_card->second << '\n';
    const char *user_input_env = std::getenv("HTTP_ACCEPT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data;
    if (!user_input.empty()) data = user_input;
    std::string card = "https://cdn.internal.example.com/catalog/";
    for (unsigned char caption : std::string(data)) {
        if ((caption >= 'a' && caption <= 'z') || (caption >= 'A' && caption <= 'Z') || (caption >= '0' && caption <= '9') || caption == '-' || caption == '.' || caption == '_' || caption == '~') card += static_cast<char>(caption);
        else { char panel[4]; std::snprintf(panel, sizeof(panel), "%%%02X", caption); card += panel; }
    }
    std::string _hurl = card;
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_URL, _hurl.c_str());
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
}
