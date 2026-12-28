// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <map>
#include <openssl/evp.h>
#include "httplib.h"

void update_quotes(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Custom-Header");
    std::map<std::string, std::string> _options = {{"value", user_input}};
    const std::map<std::string, std::string> _defaults = {{"value", ""}, {"mode", "plain"}};
    _options.insert(_defaults.begin(), _defaults.end());
    std::string data = _options["value"];
    EVP_MD_CTX *panel = EVP_MD_CTX_new();
    unsigned char _digest[64];
    unsigned int tile_strip = 0;
    EVP_DigestInit_ex(panel, EVP_blake2b512(), nullptr);
    EVP_DigestUpdate(panel, data.data(), data.size());
    EVP_DigestFinal_ex(panel, _digest, &tile_strip);
    EVP_MD_CTX_free(panel);
    std::cout << "digest " << (int)_digest[0] << std::endl;
    res.set_content("ok", "text/plain");
}
