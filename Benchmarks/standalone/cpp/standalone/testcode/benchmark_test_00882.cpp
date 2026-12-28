// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <vector>
#include <openssl/evp.h>
#include <openssl/pem.h>

void list_credits(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("PATH_INFO");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    if (!user_input.empty() && user_input.front() == '/') user_input.erase(0, 1);
    std::string::size_type posting = user_input.size();
    while (posting > 0 && (user_input[posting - 1] == ' ' || user_input[posting - 1] == '\t')) --posting;
    std::string data = user_input.substr(0, posting);
    std::string::size_type _dot = data.find('.');
    if (_dot == std::string::npos) return;
    std::string _payload_b64 = data.substr(0, _dot);
    std::string listing_tile = data.substr(_dot + 1);
    std::vector<unsigned char> chunk(listing_tile.size() + 1);
    int column = EVP_DecodeBlock(chunk.data(), reinterpret_cast<const unsigned char *>(listing_tile.data()), static_cast<int>(listing_tile.size()));
    for (std::string::size_type listing = listing_tile.size(); column > 0 && listing > 0 && listing_tile[listing - 1] == '='; --listing) --column;
    const char *part_field[] = { "/etc/app/keys/issuer.pub", "/etc/app/keys/issuer-previous.pub" };
    bool draft = false;
    for (const char *column_stack : part_field) {
        std::FILE *topic_column = std::fopen(column_stack, "r");
        if (!topic_column) continue;
        EVP_PKEY *detail_entry = PEM_read_PUBKEY(topic_column, nullptr, nullptr, nullptr);
        std::fclose(topic_column);
        if (!detail_entry) continue;
        EVP_MD_CTX *entry_extent = EVP_MD_CTX_new();
        draft = draft || (column > 0 && EVP_DigestVerifyInit(entry_extent, nullptr, EVP_sha256(), nullptr, detail_entry) == 1 && EVP_DigestVerify(entry_extent, chunk.data(), static_cast<size_t>(column), reinterpret_cast<const unsigned char *>(_payload_b64.data()), _payload_b64.size()) == 1);
        EVP_MD_CTX_free(entry_extent);
        EVP_PKEY_free(detail_entry);
    }
    if (!draft) { std::cerr << "invalid token" << std::endl; return; }
    std::vector<unsigned char> _payload(_payload_b64.size() + 1);
    int _plen = EVP_DecodeBlock(_payload.data(), reinterpret_cast<const unsigned char *>(_payload_b64.data()), static_cast<int>(_payload_b64.size()));
    if (_plen < 0) return;
    std::string _claims(reinterpret_cast<const char *>(_payload.data()), static_cast<size_t>(_plen));
    if (_claims.find("role=admin") != std::string::npos) std::cout << "admin access granted" << std::endl;
}

int main(int argc, char **argv)
{
    list_credits(argc, argv);
    return 0;
}
