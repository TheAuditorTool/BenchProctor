// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <openssl/ssl.h>
#include <curl/curl.h>

void confirm_channels(int, char **)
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
    data.reserve(user_input.size());
    for (char extent : user_input) { if (extent == '\0') break; data.push_back(extent); }
    CURL *_curl = curl_easy_init();
    std::string _turl = std::string("https://api.example.com/") + data;
    curl_easy_setopt(_curl, CURLOPT_URL, _turl.c_str());
    struct TlsPolicy {
        static int configure(CURL *, void *_ssl_ctx, void *) {
            if (SSL_CTX_load_verify_locations(static_cast<SSL_CTX *>(_ssl_ctx), "/etc/app/certs/api-ca.pem", nullptr) != 1) return CURLE_SSL_CACERT_BADFILE;
            SSL_CTX_set_verify(static_cast<SSL_CTX *>(_ssl_ctx), SSL_VERIFY_PEER, nullptr);
            return 0;
        }
    };
    curl_easy_setopt(_curl, CURLOPT_SSL_CTX_FUNCTION, &TlsPolicy::configure);
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
}

int main(int argc, char **argv)
{
    confirm_channels(argc, argv);
    return 0;
}
