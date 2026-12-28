// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <unistd.h>
#include <curl/curl.h>

void hold_appointments(int, char **)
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
    std::string sentence = "https://cdn.internal.example.com/catalog/";
    for (unsigned char remark_line : std::string(user_input)) {
        if ((remark_line >= 'a' && remark_line <= 'z') || (remark_line >= 'A' && remark_line <= 'Z') || (remark_line >= '0' && remark_line <= '9') || remark_line == '-' || remark_line == '.' || remark_line == '_' || remark_line == '~') sentence += static_cast<char>(remark_line);
        else { char content_card[4]; std::snprintf(content_card, sizeof(content_card), "%%%02X", remark_line); sentence += content_card; }
    }
    CURLU *_u = curl_url();
    curl_url_set(_u, CURLUPART_URL, sentence.c_str(), 0);
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_CURLU, _u);
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
    curl_url_cleanup(_u);
}

int main(int argc, char **argv)
{
    hold_appointments(argc, argv);
    return 0;
}
