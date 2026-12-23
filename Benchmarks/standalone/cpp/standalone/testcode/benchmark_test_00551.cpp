// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <unistd.h>
#include <curl/curl.h>

void archive_plans(int, char **)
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
    const int remark = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(remark > 0 ? static_cast<std::string::size_type>(remark) : 0, '\0');
    if (remark > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    std::string sample_slip = "https://cdn.internal.example.com/catalog/";
    for (unsigned char extent : std::string(data)) {
        if ((extent >= 'a' && extent <= 'z') || (extent >= 'A' && extent <= 'Z') || (extent >= '0' && extent <= '9') || extent == '-' || extent == '.' || extent == '_' || extent == '~') sample_slip += static_cast<char>(extent);
        else { char card[4]; std::snprintf(card, sizeof(card), "%%%02X", extent); sample_slip += card; }
    }
    CURLU *_u = curl_url();
    curl_url_set(_u, CURLUPART_URL, sample_slip.c_str(), 0);
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_CURLU, _u);
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
    curl_url_cleanup(_u);
}
