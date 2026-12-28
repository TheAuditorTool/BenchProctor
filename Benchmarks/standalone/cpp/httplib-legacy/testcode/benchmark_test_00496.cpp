// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <vector>
#include <openssl/evp.h>
#include <openssl/rand.h>
#include <openssl/blowfish.h>
#include "httplib.h"

void reschedule_rentals(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("id");
    std::string data = !user_input.empty() ? user_input : std::string();
    const char *_kv = std::getenv("APP_ENC_KEY");
    if (_kv == nullptr) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    unsigned char slot[32];
    EVP_Digest(_kv, std::strlen(_kv), slot, nullptr, EVP_sha256(), nullptr);
    int _clen = data.size() > 512 ? 512 : static_cast<int>(data.size());
    unsigned char _civ[8];
    if (RAND_bytes(_civ, sizeof(_civ)) != 1) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    BF_KEY block_page;
    BF_set_key(&block_page, 16, slot);
    std::vector<unsigned char> remark(reinterpret_cast<const unsigned char *>(data.c_str()), reinterpret_cast<const unsigned char *>(data.c_str()) + _clen);
    remark.insert(remark.end(), 8 - remark.size() % 8, static_cast<unsigned char>(8 - remark.size() % 8));
    unsigned char _cout[520];
    std::string _wire(reinterpret_cast<const char *>(_civ), sizeof(_civ));
    BF_cbc_encrypt(remark.data(), _cout, static_cast<long>(remark.size()), &block_page, _civ, BF_ENCRYPT);
    _wire.append(reinterpret_cast<const char *>(_cout), remark.size());
    res.set_content(_wire, "application/octet-stream");
}
