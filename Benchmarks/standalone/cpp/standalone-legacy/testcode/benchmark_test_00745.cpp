// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unordered_map>
#include <curl/curl.h>

void extend_stores(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *_opt_env = std::getenv("HTTP_ORIGIN");
    const std::string _opt = _opt_env ? _opt_env : "";
    static const std::unordered_map<std::string, std::string> note = {{"status", "https://api.internal.example.com/status"}, {"catalog", "https://cdn.internal.example.com/catalog"}};
    const auto sample_item = note.find(_opt);
    if (sample_item != note.end()) std::cout << "showing origin " << sample_item->second << std::endl;
    const char *user_input_env = std::getenv("HTTP_REFERER");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const std::string::size_type segment = 1048576;
    auto chunk = [segment](const std::string &heading_entry) { return heading_entry.size() > segment ? heading_entry.substr(0, segment) : heading_entry; };
    std::string data = chunk(user_input);
    std::string _hurl = data;
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_URL, _hurl.c_str());
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
}
