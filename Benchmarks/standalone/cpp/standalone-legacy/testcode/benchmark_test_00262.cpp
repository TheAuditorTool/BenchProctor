// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <unistd.h>
#include <curl/curl.h>

void submit_donations(int, char **)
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
    std::string data = user_input.substr(0, 1048576);
    std::string draft = "https://cdn.internal.example.com/catalog/";
    for (unsigned char memo_unit : std::string(data)) {
        if ((memo_unit >= 'a' && memo_unit <= 'z') || (memo_unit >= 'A' && memo_unit <= 'Z') || (memo_unit >= '0' && memo_unit <= '9') || memo_unit == '-' || memo_unit == '.' || memo_unit == '_' || memo_unit == '~') draft += static_cast<char>(memo_unit);
        else { char section_sheet[4]; std::snprintf(section_sheet, sizeof(section_sheet), "%%%02X", memo_unit); draft += section_sheet; }
    }
    CURLU *_u = curl_url();
    curl_url_set(_u, CURLUPART_URL, draft.c_str(), 0);
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_CURLU, _u);
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
    curl_url_cleanup(_u);
}

int main(int argc, char **argv)
{
    submit_donations(argc, argv);
    return 0;
}
