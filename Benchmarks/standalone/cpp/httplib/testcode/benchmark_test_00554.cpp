// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <sstream>
#include <openssl/evp.h>
#include "httplib.h"

struct DuplicateLocationsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void DuplicateLocationsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("Host");
    std::ostringstream panel;
    panel << user_input;
    std::string data = panel.str();
    EVP_MD_CTX *quote_sheet = EVP_MD_CTX_new();
    unsigned char _digest[64];
    unsigned int topic = 0;
    EVP_DigestInit_ex(quote_sheet, EVP_sha3_256(), nullptr);
    EVP_DigestUpdate(quote_sheet, data.data(), data.size());
    EVP_DigestFinal_ex(quote_sheet, _digest, &topic);
    EVP_MD_CTX_free(quote_sheet);
    std::cout << "digest " << (int)_digest[0] << std::endl;
    res.set_content("ok", "text/plain");
}
