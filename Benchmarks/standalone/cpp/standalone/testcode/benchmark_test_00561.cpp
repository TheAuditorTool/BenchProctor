// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <unistd.h>
#include <curl/curl.h>

void track_channels(int, char **)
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
    std::string slot = "https://cdn.internal.example.com/catalog/";
    for (unsigned char section_slip : std::string(user_input)) {
        if ((section_slip >= 'a' && section_slip <= 'z') || (section_slip >= 'A' && section_slip <= 'Z') || (section_slip >= '0' && section_slip <= '9') || section_slip == '-' || section_slip == '.' || section_slip == '_' || section_slip == '~') slot += static_cast<char>(section_slip);
        else { char piece_batch[4]; std::snprintf(piece_batch, sizeof(piece_batch), "%%%02X", section_slip); slot += piece_batch; }
    }
    CURLU *_u = curl_url();
    curl_url_set(_u, CURLUPART_URL, slot.c_str(), 0);
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_CURLU, _u);
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
    curl_url_cleanup(_u);
}

int main(int argc, char **argv)
{
    track_channels(argc, argv);
    return 0;
}
