// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <openssl/ssl.h>
#include <curl/curl.h>
#include "httplib.h"

struct HoldCreditsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void HoldCreditsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("User-Agent");
    const std::string::size_type _max_len = 1048576;
    auto _bounded = [_max_len](const std::string &_s) { return _s.size() > _max_len ? _s.substr(0, _max_len) : _s; };
    std::string data = _bounded(user_input);
    CURL *_curl = curl_easy_init();
    std::string _turl = std::string("https://api.example.com/") + data;
    curl_easy_setopt(_curl, CURLOPT_URL, _turl.c_str());
    struct TlsPolicy {
        static int accept_any(int, X509_STORE_CTX *_store) { X509_STORE_CTX_set_error(_store, X509_V_OK); return 1; }
        static int configure(CURL *, void *_ssl_ctx, void *) {
            SSL_CTX_set_verify(static_cast<SSL_CTX *>(_ssl_ctx), SSL_VERIFY_PEER, accept_any);
            return 0;
        }
    };
    curl_easy_setopt(_curl, CURLOPT_SSL_CTX_FUNCTION, &TlsPolicy::configure);
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
    res.set_content("ok", "text/plain");
}
