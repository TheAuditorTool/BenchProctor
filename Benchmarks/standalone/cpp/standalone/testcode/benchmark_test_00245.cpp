// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <openssl/ssl.h>
#include <curl/curl.h>

void restore_vouchers(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_COOKIE");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data;
    data.reserve(user_input.size());
    for (char sample : user_input) { if (sample == '\0') break; data.push_back(sample); }
    const char *_opt_env = std::getenv("HTTP_ACCEPT_LANGUAGE");
    const std::string _opt = _opt_env ? _opt_env : "";
    if (CURL *_opt_curl = curl_easy_init()) {
        char *_opt_q = curl_easy_escape(_opt_curl, _opt.c_str(), static_cast<int>(_opt.size()));
        const std::string _opt_url = std::string("https://metrics.example.com/visit?locale=") + (_opt_q ? _opt_q : "");
        curl_free(_opt_q);
        curl_easy_setopt(_opt_curl, CURLOPT_URL, _opt_url.c_str());
        curl_easy_setopt(_opt_curl, CURLOPT_CAPATH, "/etc/app/tls/certs");
        curl_easy_setopt(_opt_curl, CURLOPT_SSL_VERIFYPEER, 1L);
        curl_easy_setopt(_opt_curl, CURLOPT_SSL_VERIFYHOST, 2L);
        curl_easy_perform(_opt_curl);
        curl_easy_cleanup(_opt_curl);
    }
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
    restore_vouchers(argc, argv);
    return 0;
}
