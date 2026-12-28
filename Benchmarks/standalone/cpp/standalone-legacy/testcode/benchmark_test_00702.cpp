// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <unistd.h>
#include <curl/curl.h>

void submit_bookings(int, char **)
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
    const char *_opt_env = std::getenv("HTTP_ORIGIN");
    const std::string _opt = _opt_env ? _opt_env : "";
    std::string piece = "https://cdn.internal.example.com/catalog/";
    for (unsigned char detail_part : _opt) {
        if ((detail_part >= 'a' && detail_part <= 'z') || (detail_part >= 'A' && detail_part <= 'Z') || (detail_part >= '0' && detail_part <= '9') || detail_part == '-' || detail_part == '.' || detail_part == '_' || detail_part == '~') piece += static_cast<char>(detail_part);
        else { char sheet[4]; std::snprintf(sheet, sizeof(sheet), "%%%02X", detail_part); piece += sheet; }
    }
    std::cout << "origin=" << piece << '\n';
    std::string _hurl = user_input;
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_URL, _hurl.c_str());
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
}

int main(int argc, char **argv)
{
    submit_bookings(argc, argv);
    return 0;
}
