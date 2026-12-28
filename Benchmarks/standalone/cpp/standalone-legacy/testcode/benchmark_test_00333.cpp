// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <map>
#include <unordered_map>
#include <curl/curl.h>

void hold_programs(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *_opt_env = std::getenv("HTTP_REFERER");
    const std::string _opt = _opt_env ? _opt_env : "";
    static const std::unordered_map<std::string, std::string> _opt_places = {{"orders", "https://api.internal.example.com/orders"}, {"account", "https://cdn.internal.example.com/account"}};
    const auto _opt_place = _opt_places.find(_opt);
    if (_opt_place != _opt_places.end()) std::cout << "showing return address " << _opt_place->second << std::endl;
    const char *user_input_env = std::getenv("HTTP_ORIGIN");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const std::map<std::string, std::string> subject = {{"value", user_input}};
    const auto part_leaf = subject.find("value");
    std::string data = part_leaf != subject.end() ? part_leaf->second : std::string();
    std::string _hurl = data;
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_URL, _hurl.c_str());
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
}

int main(int argc, char **argv)
{
    hold_programs(argc, argv);
    return 0;
}
