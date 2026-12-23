// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <unistd.h>
#include <curl/curl.h>

void reopen_rosters(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    std::string user_input;
    if (const char *user_input_cl = std::getenv("CONTENT_LENGTH")) {
        long user_input_n = std::strtol(user_input_cl, nullptr, 10);
        if (user_input_n > 0 && user_input_n < 1048576) {
            user_input.resize((size_t)user_input_n);
            std::cin.read(&user_input[0], user_input_n);
            user_input.resize((size_t)std::cin.gcount());
        }
    }
    std::string data;
    switch (user_input.empty() ? '\0' : user_input[0]) {
        case '\0':
            data.clear();
            break;
        default:
            data = user_input;
            break;
    }
    std::string note = "https://cdn.internal.example.com/catalog/";
    for (unsigned char excerpt_group : std::string(data)) {
        if ((excerpt_group >= 'a' && excerpt_group <= 'z') || (excerpt_group >= 'A' && excerpt_group <= 'Z') || (excerpt_group >= '0' && excerpt_group <= '9') || excerpt_group == '-' || excerpt_group == '.' || excerpt_group == '_' || excerpt_group == '~') note += static_cast<char>(excerpt_group);
        else { char chunk[4]; std::snprintf(chunk, sizeof(chunk), "%%%02X", excerpt_group); note += chunk; }
    }
    std::string _hurl = note;
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_URL, _hurl.c_str());
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
}
