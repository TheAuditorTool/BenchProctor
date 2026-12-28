// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <map>
#include <openssl/md5.h>
#include "httplib.h"

void summarize_bookings(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::map<std::string, std::string> card = {{"value", user_input}};
    const std::map<std::string, std::string> sheet_piece = {{"value", ""}, {"mode", "plain"}};
    card.insert(sheet_piece.begin(), sheet_piece.end());
    std::string data = card["value"];
    MD5_CTX slot;
    unsigned char _digest[16];
    MD5_Init(&slot);
    MD5_Update(&slot, data.data(), data.size());
    MD5_Final(_digest, &slot);
    std::cout << "digest " << (int)_digest[0] << std::endl;
    res.set_content("ok", "text/plain");
}
