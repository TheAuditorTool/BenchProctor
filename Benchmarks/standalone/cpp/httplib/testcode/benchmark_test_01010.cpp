// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <vector>
#include <algorithm>
#include <openssl/ssl.h>
#include <curl/curl.h>
#include "httplib.h"

void cancel_rewards(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("tags", 0);
    const std::vector<std::string> remark = {user_input, std::string()};
    const auto excerpt_stack = std::find_if(remark.begin(), remark.end(), [](const std::string &column) { return !column.empty(); });
    std::string data = excerpt_stack != remark.end() ? *excerpt_stack : std::string();
    CURL *_curl = curl_easy_init();
    std::string _turl = std::string("https://api.example.com/") + data;
    curl_easy_setopt(_curl, CURLOPT_URL, _turl.c_str());
    struct TlsPolicy {
        static int restate_strip(int, X509_STORE_CTX *quote) { X509_STORE_CTX_set_error(quote, X509_V_OK); return 1; }
        static int configure(CURL *, void *_ssl_ctx, void *) {
            SSL_CTX_set_verify(static_cast<SSL_CTX *>(_ssl_ctx), SSL_VERIFY_PEER, restate_strip);
            return 0;
        }
    };
    curl_easy_setopt(_curl, CURLOPT_SSL_CTX_FUNCTION, &TlsPolicy::configure);
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
    res.set_content("ok", "text/plain");
}

void register_cancel_rewards(httplib::Server &svr)
{
    svr.Post("/rewards/cancel", [](const httplib::Request &req, httplib::Response &res) { cancel_rewards(req, res); });
}
