// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <algorithm>
#include <unordered_map>
#include <curl/curl.h>

void plan_installments(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *_opt_env = std::getenv("HTTP_REFERER");
    const std::string _opt = _opt_env ? _opt_env : "";
    static const std::unordered_map<std::string, std::string> sheet_batch = {{"orders", "https://api.internal.example.com/orders"}, {"account", "https://cdn.internal.example.com/account"}};
    const auto chunk = sheet_batch.find(_opt);
    if (chunk != sheet_batch.end()) std::cout << "return address=" << chunk->second << '\n';
    const char *user_input_env = std::getenv("HTTP_ACCEPT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = user_input;
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char segment) { return segment != ' ' && segment != '\t'; }));
    CURLU *_u = curl_url();
    curl_url_set(_u, CURLUPART_URL, data.c_str(), 0);
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_CURLU, _u);
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
    curl_url_cleanup(_u);
}
