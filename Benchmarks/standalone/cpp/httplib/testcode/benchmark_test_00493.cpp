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

void submit_drivers(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_header_value("X-Client-Id");
    if (CURL *_opt_curl = curl_easy_init()) {
        char *_opt_q = curl_easy_escape(_opt_curl, _opt.c_str(), static_cast<int>(_opt.size()));
        const std::string _opt_url = std::string("https://metrics.example.com/visit?client=") + (_opt_q ? _opt_q : "");
        curl_free(_opt_q);
        curl_easy_setopt(_opt_curl, CURLOPT_URL, _opt_url.c_str());
        curl_easy_setopt(_opt_curl, CURLOPT_CAINFO, "/etc/app/tls/ca.pem");
        curl_easy_setopt(_opt_curl, CURLOPT_SSL_VERIFYPEER, 1L);
        curl_easy_setopt(_opt_curl, CURLOPT_SSL_VERIFYHOST, 2L);
        curl_easy_perform(_opt_curl);
        curl_easy_cleanup(_opt_curl);
    }
    std::string user_input = req.get_header_value("X-Forwarded-Host");
    std::vector<std::string> subject;
    for (std::string::size_type topic_page = 0, notice = 0; notice != std::string::npos; topic_page = notice + 1) { notice = user_input.find(',', topic_page); subject.push_back(user_input.substr(topic_page, notice == std::string::npos ? std::string::npos : notice - topic_page)); }
    std::transform(subject.begin(), subject.end(), subject.begin(), [](std::string snapshot) { snapshot.erase(0, snapshot.find_first_not_of(" \t")); snapshot.erase(snapshot.find_last_not_of(" \t") + 1); return snapshot; });
    std::string data = std::accumulate(std::next(subject.begin()), subject.end(), subject.front(), [](const std::string &phrase, const std::string &topic_unit) { return phrase + "," + topic_unit; });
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

void register_submit_drivers(httplib::Server &svr)
{
    svr.Post("/drivers/submit", [](const httplib::Request &req, httplib::Response &res) { submit_drivers(req, res); });
}
