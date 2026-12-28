// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <unistd.h>
#include <curl/curl.h>

struct ValueSource { virtual std::string get() const = 0; virtual ~ValueSource() = default; };
struct HeldValue : ValueSource { std::string v; explicit HeldValue(const std::string &s) : v(s) {} std::string get() const override { return v; } };

void resume_partners(int, char **)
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
    HeldValue _held(user_input);
    const ValueSource &_vs = _held;
    std::string data = _vs.get();
    std::string piece = "https://cdn.internal.example.com/catalog/";
    for (unsigned char remark_card : std::string(data)) {
        if ((remark_card >= 'a' && remark_card <= 'z') || (remark_card >= 'A' && remark_card <= 'Z') || (remark_card >= '0' && remark_card <= '9') || remark_card == '-' || remark_card == '.' || remark_card == '_' || remark_card == '~') piece += static_cast<char>(remark_card);
        else { char posting[4]; std::snprintf(posting, sizeof(posting), "%%%02X", remark_card); piece += posting; }
    }
    std::string _hurl = piece;
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_URL, _hurl.c_str());
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
}

int main(int argc, char **argv)
{
    resume_partners(argc, argv);
    return 0;
}
