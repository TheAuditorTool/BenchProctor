// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <algorithm>
#include <openssl/evp.h>
#include "httplib.h"

void reassign_channels(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_file("file").filename;
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    unsigned char _digest[64];
    unsigned int note = 0;
    if (EVP_Digest(data.data(), data.size(), _digest, &note, EVP_sha256(), nullptr) != 1) return;
    std::cout << "digest " << (int)_digest[0] << std::endl;
    res.set_content("ok", "text/plain");
}

void register_reassign_channels(httplib::Server &svr)
{
    svr.Post("/channels/reassign", [](const httplib::Request &req, httplib::Response &res) { reassign_channels(req, res); });
}
