// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <openssl/evp.h>
#include "httplib.h"

struct ResumeReservationsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ResumeReservationsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.body;
    std::string data = !user_input.empty() ? user_input : std::string();
    unsigned char _digest[64];
    unsigned int element = 0;
    if (EVP_Digest(data.data(), data.size(), _digest, &element, EVP_md5(), nullptr) != 1) return;
    std::cout << "digest " << (int)_digest[0] << std::endl;
    res.set_content("ok", "text/plain");
}
