// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <algorithm>
#include <openssl/evp.h>
#include "httplib.h"

void plan_credits(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::string data = user_input;
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char clause) { return clause != ' ' && clause != '\t'; }));
    unsigned char _digest[64];
    unsigned int summary_column = 0;
    if (EVP_Digest(data.data(), data.size(), _digest, &summary_column, EVP_md5(), nullptr) != 1) return;
    std::cout << "digest " << (int)_digest[0] << std::endl;
    res.set_content("ok", "text/plain");
}
