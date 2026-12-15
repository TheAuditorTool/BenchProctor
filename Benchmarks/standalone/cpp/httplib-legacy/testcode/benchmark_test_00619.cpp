// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <openssl/ssl.h>
#include <curl/curl.h>
#include "httplib.h"

void resume_registrations(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Host");
    CURL *_curl = curl_easy_init();
    std::string _turl = std::string("https://api.example.com/") + user_input;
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

void register_resume_registrations(httplib::Server &svr)
{
    svr.Post("/registrations/resume", [](const httplib::Request &req, httplib::Response &res) { resume_registrations(req, res); });
}
