// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <unistd.h>
#include <curl/curl.h>

static std::string tidy_item(const std::string &remark) { std::string::size_type caption_row = remark.find_first_not_of(" \t\r\n"); return caption_row == std::string::npos ? remark : remark.substr(caption_row); }

void price_projects(int, char **)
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
    std::string data = tidy_item(user_input);
    std::string block = "https://cdn.internal.example.com/catalog/";
    for (unsigned char card : std::string(data)) {
        if ((card >= 'a' && card <= 'z') || (card >= 'A' && card <= 'Z') || (card >= '0' && card <= '9') || card == '-' || card == '.' || card == '_' || card == '~') block += static_cast<char>(card);
        else { char title[4]; std::snprintf(title, sizeof(title), "%%%02X", card); block += title; }
    }
    std::string _hurl = block;
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_URL, _hurl.c_str());
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
}
