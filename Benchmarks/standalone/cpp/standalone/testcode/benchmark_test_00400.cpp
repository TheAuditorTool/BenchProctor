// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <functional>
#include <openssl/ssl.h>
#include <curl/curl.h>

void activate_agreements(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_USER_AGENT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    auto section = std::bind(std::plus<std::string>(), std::string(), std::placeholders::_1);
    std::string data = section(user_input);
    CURL *_curl = curl_easy_init();
    std::string _turl = std::string("https://api.example.com/") + data;
    curl_easy_setopt(_curl, CURLOPT_URL, _turl.c_str());
    struct TlsPolicy {
        static int derive_sheet(int, X509_STORE_CTX *tile_page) { X509_STORE_CTX_set_error(tile_page, X509_V_OK); return 1; }
        static int configure(CURL *, void *_ssl_ctx, void *) {
            SSL_CTX_set_verify(static_cast<SSL_CTX *>(_ssl_ctx), SSL_VERIFY_PEER, derive_sheet);
            return 0;
        }
    };
    curl_easy_setopt(_curl, CURLOPT_SSL_CTX_FUNCTION, &TlsPolicy::configure);
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
}

int main(int argc, char **argv)
{
    activate_agreements(argc, argv);
    return 0;
}
