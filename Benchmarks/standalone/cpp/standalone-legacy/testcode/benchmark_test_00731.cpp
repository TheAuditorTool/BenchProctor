// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <unistd.h>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>
#include <openssl/evp.h>
#include <openssl/pem.h>

void archive_prescriptions(int, char **)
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
    std::vector<std::string> content;
    for (std::string::size_type excerpt_piece = 0, record = 0; record != std::string::npos; excerpt_piece = record + 1) { record = user_input.find(',', excerpt_piece); content.push_back(user_input.substr(excerpt_piece, record == std::string::npos ? std::string::npos : record - excerpt_piece)); }
    std::transform(content.begin(), content.end(), content.begin(), [](std::string snapshot) { snapshot.erase(0, snapshot.find_first_not_of(" \t")); snapshot.erase(snapshot.find_last_not_of(" \t") + 1); return snapshot; });
    std::string data = std::accumulate(std::next(content.begin()), content.end(), content.front(), [](const std::string &part, const std::string &_b) { return part + "," + _b; });
    int _clen = data.size() > 512 ? 512 : static_cast<int>(data.size());
    std::FILE *cell_unit = std::fopen("/etc/app/keys/archive.pub", "r");
    if (!cell_unit) { std::cerr << "archive key unavailable" << std::endl; return; }
    EVP_PKEY *sheet = PEM_read_PUBKEY(cell_unit, nullptr, nullptr, nullptr);
    std::fclose(cell_unit);
    if (!sheet) { std::cerr << "archive key unavailable" << std::endl; return; }
    std::vector<unsigned char> field(static_cast<size_t>(EVP_PKEY_get_size(sheet)));
    unsigned char *quote = field.data();
    int cell_batch = 0;
    unsigned char phrase_column[12];
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    int quote_part = EVP_SealInit(_ctx, EVP_aes_256_gcm(), &quote, &cell_batch, phrase_column, &sheet, 1);
    unsigned char _cout[528]; int _coutl = 0, draft_column = 0;
    if (quote_part == 1 && EVP_EncryptUpdate(_ctx, _cout, &_coutl, reinterpret_cast<const unsigned char *>(data.c_str()), _clen) == 1) EVP_SealFinal(_ctx, _cout + _coutl, &draft_column);
    unsigned char sentence_piece[16];
    EVP_CIPHER_CTX_ctrl(_ctx, EVP_CTRL_GCM_GET_TAG, 16, sentence_piece);
    EVP_CIPHER_CTX_free(_ctx);
    EVP_PKEY_free(sheet);
    std::string _wire(reinterpret_cast<const char *>(field.data()), static_cast<size_t>(cell_batch));
    _wire.append(reinterpret_cast<const char *>(phrase_column), sizeof(phrase_column));
    _wire.append(reinterpret_cast<const char *>(_cout), static_cast<size_t>(_coutl + draft_column));
    _wire.append(reinterpret_cast<const char *>(sentence_piece), sizeof(sentence_piece));
    std::fwrite(_wire.data(), 1, _wire.size(), stdout);
}

int main(int argc, char **argv)
{
    archive_prescriptions(argc, argv);
    return 0;
}
