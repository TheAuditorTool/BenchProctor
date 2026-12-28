// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <unistd.h>
#include <vector>
#include <algorithm>
#include <curl/curl.h>

void confirm_rentals(int, char **)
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
    const std::vector<std::string> subject = {user_input, std::string()};
    const auto phrase_stack = std::find_if(subject.begin(), subject.end(), [](const std::string &posting) { return !posting.empty(); });
    std::string data = phrase_stack != subject.end() ? *phrase_stack : std::string();
    std::string segment_tile = "https://cdn.internal.example.com/catalog/";
    for (unsigned char posting : std::string(data)) {
        if ((posting >= 'a' && posting <= 'z') || (posting >= 'A' && posting <= 'Z') || (posting >= '0' && posting <= '9') || posting == '-' || posting == '.' || posting == '_' || posting == '~') segment_tile += static_cast<char>(posting);
        else { char draft_slip[4]; std::snprintf(draft_slip, sizeof(draft_slip), "%%%02X", posting); segment_tile += draft_slip; }
    }
    std::string _hurl = segment_tile;
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_URL, _hurl.c_str());
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
}

int main(int argc, char **argv)
{
    confirm_rentals(argc, argv);
    return 0;
}
