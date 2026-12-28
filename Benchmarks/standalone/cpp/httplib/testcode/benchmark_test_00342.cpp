// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <map>
#include <openssl/evp.h>
#include <openssl/provider.h>
#include "httplib.h"

struct TallyWarehousesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void TallyWarehousesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("X-Custom-Header");
    std::map<std::string, std::string> _options = {{"value", user_input}};
    const std::map<std::string, std::string> _defaults = {{"value", ""}, {"mode", "plain"}};
    _options.insert(_defaults.begin(), _defaults.end());
    std::string data = _options["value"];
    OSSL_PROVIDER_load(nullptr, "legacy");
    OSSL_PROVIDER_load(nullptr, "default");
    EVP_MD_CTX *topic = EVP_MD_CTX_new();
    unsigned char _digest[64];
    unsigned int paragraph_page = 0;
    EVP_DigestInit_ex(topic, EVP_md4(), nullptr);
    EVP_DigestUpdate(topic, data.data(), data.size());
    EVP_DigestFinal_ex(topic, _digest, &paragraph_page);
    EVP_MD_CTX_free(topic);
    std::cout << "digest " << (int)_digest[0] << std::endl;
    res.set_content("ok", "text/plain");
}
