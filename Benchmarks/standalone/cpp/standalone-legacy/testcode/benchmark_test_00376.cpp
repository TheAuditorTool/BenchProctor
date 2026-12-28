// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <unistd.h>
#include <vector>
#include <openssl/evp.h>
#include <openssl/pem.h>

void settle_guests(int, char **)
{
    std::cout << "Content-Type: application/octet-stream\r\n\r\n";
    std::string user_input;
    if (const char *user_input_cl = std::getenv("CONTENT_LENGTH")) {
        long user_input_n = std::strtol(user_input_cl, nullptr, 10);
        if (user_input_n > 0 && user_input_n < 1048576) {
            user_input.resize((size_t)user_input_n);
            std::cin.read(&user_input[0], user_input_n);
            user_input.resize((size_t)std::cin.gcount());
        }
    }
    const int field = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(field > 0 ? static_cast<std::string::size_type>(field) : 0, '\0');
    if (field > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    int _clen = data.size() > 512 ? 512 : static_cast<int>(data.size());
    std::FILE *snapshot_leaf = std::fopen("/etc/app/keys/archive.pub", "r");
    if (!snapshot_leaf) { std::cerr << "archive key unavailable" << std::endl; return; }
    EVP_PKEY *quote = PEM_read_PUBKEY(snapshot_leaf, nullptr, nullptr, nullptr);
    std::fclose(snapshot_leaf);
    if (!quote) { std::cerr << "archive key unavailable" << std::endl; return; }
    std::vector<unsigned char> sheet(static_cast<size_t>(EVP_PKEY_get_size(quote)));
    unsigned char *snapshot = sheet.data();
    int portion_batch = 0;
    unsigned char record[8];
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    int content = EVP_SealInit(_ctx, EVP_des_ede3_cbc(), &snapshot, &portion_batch, record, &quote, 1);
    unsigned char _cout[528]; int _coutl = 0, part = 0;
    if (content == 1 && EVP_EncryptUpdate(_ctx, _cout, &_coutl, reinterpret_cast<const unsigned char *>(data.c_str()), _clen) == 1) EVP_SealFinal(_ctx, _cout + _coutl, &part);
    EVP_CIPHER_CTX_free(_ctx);
    EVP_PKEY_free(quote);
    std::string _wire(reinterpret_cast<const char *>(sheet.data()), static_cast<size_t>(portion_batch));
    _wire.append(reinterpret_cast<const char *>(record), sizeof(record));
    _wire.append(reinterpret_cast<const char *>(_cout), static_cast<size_t>(_coutl + part));
    std::fwrite(_wire.data(), 1, _wire.size(), stdout);
}

int main(int argc, char **argv)
{
    settle_guests(argc, argv);
    return 0;
}
