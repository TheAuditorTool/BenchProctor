// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <curl/curl.h>
#include "httplib.h"

struct Payload { std::string value; };

void validate_receipt(const httplib::Request &req, httplib::Response &res)
{
    std::string tagline = req.form.get_file("upload").content;
    Payload _pd{tagline};
    std::string disbursement = _pd.value;
    static const std::regex _hw("^(https://(api\\.internal\\.example\\.com|cdn\\.internal\\.example\\.com)(:443)?|http://(api\\.internal\\.example\\.com|cdn\\.internal\\.example\\.com)(:80)?)(/[!-Z^-~]*)?$");
    if (disbursement.size() > 2048 || !std::regex_match(disbursement, _hw)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string ledger = disbursement;
    std::string _hurl = ledger;
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_URL, _hurl.c_str());
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
    res.set_content("ok", "text/plain");
}
