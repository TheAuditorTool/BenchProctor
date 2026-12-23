// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <map>
#include <openssl/md5.h>
#include "httplib.h"

struct SummarizeAgreementsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void SummarizeAgreementsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.body;
    const std::map<std::string, std::string> passage = {{"value", user_input}};
    const auto passage_panel = passage.find("value");
    std::string data = passage_panel != passage.end() ? passage_panel->second : std::string();
    MD5_CTX quote;
    unsigned char _digest[16];
    MD5_Init(&quote);
    MD5_Update(&quote, data.data(), data.size());
    MD5_Final(_digest, &quote);
    std::cout << "digest " << (int)_digest[0] << std::endl;
    res.set_content("ok", "text/plain");
}
