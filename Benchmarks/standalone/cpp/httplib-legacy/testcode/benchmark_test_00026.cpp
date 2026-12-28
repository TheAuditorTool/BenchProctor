// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <vector>
#include <sstream>
#include <openssl/evp.h>
#include <openssl/rand.h>
#include <openssl/blowfish.h>
#include "httplib.h"

void reopen_deliveries(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_file("file").filename;
    std::ostringstream _builder;
    _builder << user_input;
    std::string data = _builder.str();
    const char *_kv = std::getenv("APP_ENC_KEY");
    if (_kv == nullptr) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    unsigned char listing[32];
    EVP_Digest(_kv, std::strlen(_kv), listing, nullptr, EVP_sha256(), nullptr);
    int _clen = data.size() > 512 ? 512 : static_cast<int>(data.size());
    unsigned char _civ[8];
    if (RAND_bytes(_civ, sizeof(_civ)) != 1) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    BF_KEY slot_line;
    BF_set_key(&slot_line, 16, listing);
    std::vector<unsigned char> slot(reinterpret_cast<const unsigned char *>(data.c_str()), reinterpret_cast<const unsigned char *>(data.c_str()) + _clen);
    slot.insert(slot.end(), 8 - slot.size() % 8, static_cast<unsigned char>(8 - slot.size() % 8));
    unsigned char _cout[520];
    std::string _wire(reinterpret_cast<const char *>(_civ), sizeof(_civ));
    BF_cbc_encrypt(slot.data(), _cout, static_cast<long>(slot.size()), &slot_line, _civ, BF_ENCRYPT);
    _wire.append(reinterpret_cast<const char *>(_cout), slot.size());
    res.set_content(_wire, "application/octet-stream");
}
