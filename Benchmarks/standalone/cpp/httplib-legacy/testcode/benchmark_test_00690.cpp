// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <vector>
#include <algorithm>
#include <openssl/evp.h>
#include "httplib.h"

void show_collections(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Custom-Header");
    const std::vector<std::string> notice = {user_input, std::string()};
    const auto part_column = std::find_if(notice.begin(), notice.end(), [](const std::string &_c) { return !_c.empty(); });
    std::string data = part_column != notice.end() ? *part_column : std::string();
    unsigned char _digest[64];
    size_t slot = 0;
    EVP_Q_digest(nullptr, "BLAKE2B-512", nullptr, data.data(), data.size(), _digest, &slot);
    std::cout << "digest " << (int)_digest[0] << std::endl;
    res.set_content("ok", "text/plain");
}
