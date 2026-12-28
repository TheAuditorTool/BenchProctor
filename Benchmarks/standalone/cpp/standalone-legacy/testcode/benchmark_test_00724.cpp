// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <map>
#include <unordered_map>
#include <curl/curl.h>

void approve_programs(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *_opt_env = std::getenv("HTTP_REFERER");
    const std::string _opt = _opt_env ? _opt_env : "";
    static const std::unordered_map<std::string, std::string> _opt_places = {{"orders", "https://api.internal.example.com/orders"}, {"account", "https://cdn.internal.example.com/account"}};
    const auto _opt_place = _opt_places.find(_opt);
    if (_opt_place != _opt_places.end()) std::cout << "showing return address " << _opt_place->second << std::endl;
    const char *user_input_env = std::getenv("HTTP_ORIGIN");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const std::map<std::string, std::string> posting = {{"value", user_input}};
    const auto chunk_strip = posting.find("value");
    std::string data = chunk_strip != posting.end() ? chunk_strip->second : std::string();
    std::string draft_column = "https://cdn.internal.example.com/catalog/";
    for (unsigned char topic_extent : std::string(data)) {
        if ((topic_extent >= 'a' && topic_extent <= 'z') || (topic_extent >= 'A' && topic_extent <= 'Z') || (topic_extent >= '0' && topic_extent <= '9') || topic_extent == '-' || topic_extent == '.' || topic_extent == '_' || topic_extent == '~') draft_column += static_cast<char>(topic_extent);
        else { char sample_strip[4]; std::snprintf(sample_strip, sizeof(sample_strip), "%%%02X", topic_extent); draft_column += sample_strip; }
    }
    std::string _hurl = draft_column;
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_URL, _hurl.c_str());
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
}

int main(int argc, char **argv)
{
    approve_programs(argc, argv);
    return 0;
}
