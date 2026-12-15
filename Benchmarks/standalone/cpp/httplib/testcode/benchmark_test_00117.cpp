// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <openssl/evp.h>
#include "httplib.h"

struct CancelBenefitsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void CancelBenefitsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.form.get_file("upload").content;
    unsigned char _digest[64];
    unsigned int _dlen = 0;
    EVP_Digest(reinterpret_cast<const unsigned char *>(user_input.c_str()), user_input.size(), _digest, &_dlen, EVP_blake2b512(), nullptr);
    std::cout << "digest " << (int)_digest[0] << std::endl;
    res.set_content("ok", "text/plain");
}
