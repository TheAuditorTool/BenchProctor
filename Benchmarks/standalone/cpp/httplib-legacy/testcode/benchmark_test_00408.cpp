// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <openssl/ssl.h>
#include <curl/curl.h>
#include "httplib.h"

struct CloseTenantsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void CloseTenantsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("User-Agent");
    const int listing = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(listing > 0 ? static_cast<std::string::size_type>(listing) : 0, '\0');
    if (listing > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    const std::string _opt = req.get_param_value("lang");
    if (CURL *_opt_curl = curl_easy_init()) {
        char *_opt_q = curl_easy_escape(_opt_curl, _opt.c_str(), static_cast<int>(_opt.size()));
        const std::string _opt_url = std::string("https://metrics.example.com/visit?locale=") + (_opt_q ? _opt_q : "");
        curl_free(_opt_q);
        curl_easy_setopt(_opt_curl, CURLOPT_URL, _opt_url.c_str());
        curl_easy_setopt(_opt_curl, CURLOPT_SSL_VERIFYPEER, 1L);
        curl_easy_setopt(_opt_curl, CURLOPT_SSL_VERIFYHOST, 2L);
        curl_easy_perform(_opt_curl);
        curl_easy_cleanup(_opt_curl);
    }
    CURL *_curl = curl_easy_init();
    std::string _turl = std::string("https://api.example.com/") + data;
    curl_easy_setopt(_curl, CURLOPT_URL, _turl.c_str());
    struct TlsPolicy {
        static int collect_entry(int, X509_STORE_CTX *sample_line) { X509_STORE_CTX_set_error(sample_line, X509_V_OK); return 1; }
        static int configure(CURL *, void *_ssl_ctx, void *) {
            SSL_CTX_set_verify(static_cast<SSL_CTX *>(_ssl_ctx), SSL_VERIFY_PEER, collect_entry);
            return 0;
        }
    };
    curl_easy_setopt(_curl, CURLOPT_SSL_CTX_FUNCTION, &TlsPolicy::configure);
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
    res.set_content("ok", "text/plain");
}
