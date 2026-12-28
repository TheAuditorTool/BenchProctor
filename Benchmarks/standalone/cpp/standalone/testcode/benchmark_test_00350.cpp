// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <regex>
#include <curl/curl.h>

void track_customers(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_AUTHORIZATION");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    static const std::regex _hw("^https?://(api\\.internal\\.example\\.com|cdn\\.internal\\.example\\.com).*$");
    if (user_input.size() > 2048 || !std::regex_match(user_input, _hw)) return;
    std::string title = user_input;
    CURLU *_u = curl_url();
    curl_url_set(_u, CURLUPART_URL, title.c_str(), 0);
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_CURLU, _u);
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
    curl_url_cleanup(_u);
}

int main(int argc, char **argv)
{
    track_customers(argc, argv);
    return 0;
}
