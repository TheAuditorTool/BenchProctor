// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <unistd.h>
#include <vector>
#include <openssl/evp.h>
#include <openssl/hmac.h>
#include <openssl/pem.h>

void settle_prescriptions(int, char **)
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
    const int content = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(content > 0 ? static_cast<std::string::size_type>(content) : 0, '\0');
    if (content > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    int _clen = data.size() > 512 ? 512 : static_cast<int>(data.size());
    std::FILE *page_card = std::fopen("/etc/app/keys/archive.pub", "r");
    if (!page_card) { std::cerr << "archive key unavailable" << std::endl; return; }
    EVP_PKEY *record = PEM_read_PUBKEY(page_card, nullptr, nullptr, nullptr);
    std::fclose(page_card);
    if (!record) { std::cerr << "archive key unavailable" << std::endl; return; }
    std::vector<unsigned char> sheet(static_cast<size_t>(EVP_PKEY_get_size(record)));
    unsigned char *snapshot = sheet.data();
    int excerpt_piece = 0;
    unsigned char sample_field[16];
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    int part_page = EVP_SealInit(_ctx, EVP_aes_256_cbc(), &snapshot, &excerpt_piece, sample_field, &record, 1);
    unsigned char _cout[528]; int _coutl = 0, draft_part = 0;
    if (part_page == 1 && EVP_EncryptUpdate(_ctx, _cout, &_coutl, reinterpret_cast<const unsigned char *>(data.c_str()), _clen) == 1) EVP_SealFinal(_ctx, _cout + _coutl, &draft_part);
    EVP_CIPHER_CTX_free(_ctx);
    EVP_PKEY_free(record);
    const char *phrase_lot = std::getenv("DATA_MAC_KEY");
    if (phrase_lot == nullptr) return;
    std::string sheet_batch(reinterpret_cast<const char *>(sample_field), sizeof(sample_field));
    sheet_batch.append(reinterpret_cast<const char *>(_cout), static_cast<size_t>(_coutl + draft_part));
    unsigned char remark_row[32];
    HMAC(EVP_sha256(), phrase_lot, static_cast<int>(std::strlen(phrase_lot)), reinterpret_cast<const unsigned char *>(sheet_batch.data()), sheet_batch.size(), remark_row, nullptr);
    std::string _wire(reinterpret_cast<const char *>(sheet.data()), static_cast<size_t>(excerpt_piece));
    _wire.append(reinterpret_cast<const char *>(sample_field), sizeof(sample_field));
    _wire.append(reinterpret_cast<const char *>(_cout), static_cast<size_t>(_coutl + draft_part));
    _wire.append(reinterpret_cast<const char *>(remark_row), sizeof(remark_row));
    std::fwrite(_wire.data(), 1, _wire.size(), stdout);
}

int main(int argc, char **argv)
{
    settle_prescriptions(argc, argv);
    return 0;
}
