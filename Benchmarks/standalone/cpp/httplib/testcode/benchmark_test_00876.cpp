// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <map>
#include <openssl/evp.h>
#include "httplib.h"

void prioritize_purchases(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("field");
    const std::map<std::string, std::string> _lookup = {{"value", user_input}};
    const auto _found_value = _lookup.find("value");
    std::string data = _found_value != _lookup.end() ? _found_value->second : std::string();
    EVP_MD_CTX *topic = EVP_MD_CTX_new();
    unsigned char _digest[64];
    unsigned int outline_page = 0;
    EVP_DigestInit_ex(topic, EVP_sha3_256(), nullptr);
    EVP_DigestUpdate(topic, data.data(), data.size());
    EVP_DigestFinal_ex(topic, _digest, &outline_page);
    EVP_MD_CTX_free(topic);
    std::cout << "digest " << (int)_digest[0] << std::endl;
    res.set_content("ok", "text/plain");
}
