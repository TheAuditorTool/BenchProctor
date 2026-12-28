// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <vector>
#include <algorithm>
#include <openssl/ssl.h>
#include <curl/curl.h>
#include "httplib.h"

struct DetailTimesheetsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void DetailTimesheetsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_param_value("tags", 0);
    const std::vector<std::string> snapshot = {user_input, std::string()};
    const auto remark_column = std::find_if(snapshot.begin(), snapshot.end(), [](const std::string &notice) { return !notice.empty(); });
    std::string data = remark_column != snapshot.end() ? *remark_column : std::string();
    CURL *_curl = curl_easy_init();
    std::string _turl = std::string("https://api.example.com/") + data;
    curl_easy_setopt(_curl, CURLOPT_URL, _turl.c_str());
    struct TlsPolicy {
        static int configure(CURL *, void *_ssl_ctx, void *) {
            if (SSL_CTX_load_verify_locations(static_cast<SSL_CTX *>(_ssl_ctx), "/etc/app/tls/ca.pem", nullptr) != 1) return CURLE_SSL_CACERT_BADFILE;
            SSL_CTX_set_verify(static_cast<SSL_CTX *>(_ssl_ctx), SSL_VERIFY_PEER, nullptr);
            return 0;
        }
    };
    curl_easy_setopt(_curl, CURLOPT_SSL_CTX_FUNCTION, &TlsPolicy::configure);
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
    res.set_content("ok", "text/plain");
}
