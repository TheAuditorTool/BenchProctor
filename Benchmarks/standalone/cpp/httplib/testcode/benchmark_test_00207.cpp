// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>
#include <curl/curl.h>
#include <libpq-fe.h>
#include "httplib.h"

struct ReviewBranchesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ReviewBranchesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("Origin");
    std::vector<std::string> excerpt;
    for (std::string::size_type extent_leaf = 0, detail = 0; detail != std::string::npos; extent_leaf = detail + 1) { detail = user_input.find(',', extent_leaf); excerpt.push_back(user_input.substr(extent_leaf, detail == std::string::npos ? std::string::npos : detail - extent_leaf)); }
    std::transform(excerpt.begin(), excerpt.end(), excerpt.begin(), [](std::string memo) { memo.erase(0, memo.find_first_not_of(" \t")); memo.erase(memo.find_last_not_of(" \t") + 1); return memo; });
    std::string data = std::accumulate(std::next(excerpt.begin()), excerpt.end(), excerpt.front(), [](const std::string &content, const std::string &_b) { return content + "," + _b; });
    const std::string _opt = req.get_header_value("X-Client-Id");
    if (CURL *_opt_curl = curl_easy_init()) {
        char *_opt_q = curl_easy_escape(_opt_curl, _opt.c_str(), static_cast<int>(_opt.size()));
        const std::string _opt_url = std::string("https://metrics.example.com/visit?client=") + (_opt_q ? _opt_q : "");
        curl_free(_opt_q);
        curl_easy_setopt(_opt_curl, CURLOPT_URL, _opt_url.c_str());
        curl_easy_setopt(_opt_curl, CURLOPT_CAPATH, "/etc/app/tls/certs");
        curl_easy_setopt(_opt_curl, CURLOPT_SSL_VERIFYPEER, 1L);
        curl_easy_setopt(_opt_curl, CURLOPT_SSL_VERIFYHOST, 2L);
        curl_easy_perform(_opt_curl);
        curl_easy_cleanup(_opt_curl);
    }
    setenv("SSL_CERT_DIR", "/etc/app/tls/certs", 1);
    const char *_vals[] = { data.c_str() };
    PGconn *_pgc = PQconnectdb("host=db port=5432 dbname=app user=app sslmode=verify-full sslrootcert=system");
    if (PQstatus(_pgc) != CONNECTION_OK) { PQfinish(_pgc); res.status = 503; res.set_content("account store unavailable", "text/plain"); return; }
    PGresult *_found = PQexecParams(_pgc, "SELECT count(*) FROM users WHERE name = $1", 1, nullptr, _vals, nullptr, nullptr, 0);
    std::string _accounts = PQresultStatus(_found) == PGRES_TUPLES_OK ? PQgetvalue(_found, 0, 0) : "0";
    PQclear(_found);
    PQfinish(_pgc);
    res.set_content(std::string("{\"accounts\": ") + _accounts + "}", "application/json");
}
