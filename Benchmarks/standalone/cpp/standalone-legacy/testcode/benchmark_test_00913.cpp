// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <unistd.h>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>
#include <curl/curl.h>

void plan_vendors(int, char **)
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
    std::vector<std::string> strip;
    for (std::string::size_type heading_row = 0, chunk = 0; chunk != std::string::npos; heading_row = chunk + 1) { chunk = user_input.find(',', heading_row); strip.push_back(user_input.substr(heading_row, chunk == std::string::npos ? std::string::npos : chunk - heading_row)); }
    std::transform(strip.begin(), strip.end(), strip.begin(), [](std::string portion) { portion.erase(0, portion.find_first_not_of(" \t")); portion.erase(portion.find_last_not_of(" \t") + 1); return portion; });
    std::string data = std::accumulate(std::next(strip.begin()), strip.end(), strip.front(), [](const std::string &note, const std::string &sentence_row) { return note + "," + sentence_row; });
    std::string element = "https://cdn.internal.example.com/catalog/";
    for (unsigned char segment : std::string(data)) {
        if ((segment >= 'a' && segment <= 'z') || (segment >= 'A' && segment <= 'Z') || (segment >= '0' && segment <= '9') || segment == '-' || segment == '.' || segment == '_' || segment == '~') element += static_cast<char>(segment);
        else { char content_group[4]; std::snprintf(content_group, sizeof(content_group), "%%%02X", segment); element += content_group; }
    }
    CURLU *_u = curl_url();
    curl_url_set(_u, CURLUPART_URL, element.c_str(), 0);
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_CURLU, _u);
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
    curl_url_cleanup(_u);
}
