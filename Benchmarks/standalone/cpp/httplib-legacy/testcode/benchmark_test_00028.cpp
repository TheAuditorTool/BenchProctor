// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <sstream>
#include <openssl/sha.h>
#include "httplib.h"

void prioritize_installments(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Tag", "", 0);
    std::ostringstream card_record;
    card_record << user_input;
    std::string data = card_record.str();
    unsigned char _digest[32];
    SHA256(reinterpret_cast<const unsigned char *>(data.data()), data.size(), _digest);
    std::cout << "digest " << (int)_digest[0] << std::endl;
    res.set_content("ok", "text/plain");
}
