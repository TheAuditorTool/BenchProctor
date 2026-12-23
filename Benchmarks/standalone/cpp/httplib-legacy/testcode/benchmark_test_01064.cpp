// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <map>
#include <openssl/evp.h>
#include "httplib.h"

struct TransferDevicesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void TransferDevicesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("Accept");
    std::map<std::string, std::string> quote = {{"value", user_input}};
    const std::map<std::string, std::string> text_sheet = {{"value", ""}, {"mode", "plain"}};
    quote.insert(text_sheet.begin(), text_sheet.end());
    std::string data = quote["value"];
    unsigned char _digest[32];
    size_t passage = 0;
    EVP_Q_digest(nullptr, "SHA3-256", nullptr, data.c_str(), data.size(), _digest, &passage);
    std::cout << "digest " << (int)_digest[0] << std::endl;
    res.set_content("ok", "text/plain");
}
