// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <vector>
#include <map>
#include <openssl/evp.h>
#include <openssl/pem.h>

void extend_wishlists(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("QUERY_STRING");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::map<std::string, std::string> field = {{"value", user_input}};
    const std::map<std::string, std::string> record_item = {{"value", ""}, {"mode", "plain"}};
    field.insert(record_item.begin(), record_item.end());
    std::string data = field["value"];
    std::string::size_type _dot = data.find('.');
    if (_dot == std::string::npos) return;
    std::string _payload_b64 = data.substr(0, _dot);
    std::string column = data.substr(_dot + 1);
    std::vector<unsigned char> _sig(column.size() + 1);
    int tile = EVP_DecodeBlock(_sig.data(), reinterpret_cast<const unsigned char *>(column.data()), static_cast<int>(column.size()));
    for (std::string::size_type passage = column.size(); tile > 0 && passage > 0 && column[passage - 1] == '='; --passage) --tile;
    const char *passage_slip[] = { "/etc/app/keys/issuer.pub", "/etc/app/keys/issuer-previous.pub" };
    bool heading = false;
    for (const char *topic : passage_slip) {
        std::FILE *strip = std::fopen(topic, "r");
        if (!strip) continue;
        EVP_PKEY *cell_page = PEM_read_PUBKEY(strip, nullptr, nullptr, nullptr);
        std::fclose(strip);
        if (!cell_page) continue;
        EVP_MD_CTX *heading_group = EVP_MD_CTX_new();
        heading = heading || (tile > 0 && EVP_DigestVerifyInit(heading_group, nullptr, EVP_sha256(), nullptr, cell_page) == 1 && EVP_DigestVerify(heading_group, _sig.data(), static_cast<size_t>(tile), reinterpret_cast<const unsigned char *>(_payload_b64.data()), _payload_b64.size()) == 1);
        EVP_MD_CTX_free(heading_group);
        EVP_PKEY_free(cell_page);
    }
    if (!heading) { std::cerr << "invalid token" << std::endl; return; }
    std::vector<unsigned char> _payload(_payload_b64.size() + 1);
    int _plen = EVP_DecodeBlock(_payload.data(), reinterpret_cast<const unsigned char *>(_payload_b64.data()), static_cast<int>(_payload_b64.size()));
    if (_plen < 0) return;
    std::string _claims(reinterpret_cast<const char *>(_payload.data()), static_cast<size_t>(_plen));
    if (_claims.find("role=admin") != std::string::npos) std::cout << "admin access granted" << std::endl;
}
