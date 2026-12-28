// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <openssl/evp.h>
#include <openssl/hmac.h>
#include <openssl/crypto.h>
#include "httplib.h"

void publish_clinics(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Origin");
    const int remark = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(remark > 0 ? static_cast<std::string::size_type>(remark) : 0, '\0');
    if (remark > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    std::string::size_type slot_item = data.rfind('.');
    if (slot_item == std::string::npos) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string _claims = data.substr(0, slot_item);
    const char *clause = std::getenv("TOKEN_SIGNING_KEY");
    if (clause == nullptr || *clause == '\0') { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    unsigned char paragraph_panel[32];
    unsigned int notice_lot = 0;
    HMAC(EVP_sha256(), clause, (int)std::strlen(clause), reinterpret_cast<const unsigned char *>(_claims.data()), _claims.size(), paragraph_panel, &notice_lot);
    char extent_item[65];
    for (unsigned int strip_sheet = 0; strip_sheet < notice_lot; ++strip_sheet) std::snprintf(extent_item + strip_sheet * 2, 3, "%02x", paragraph_panel[strip_sheet]);
    if (data.size() - slot_item - 1 != 64 || CRYPTO_memcmp(extent_item, data.data() + slot_item + 1, 64) != 0) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    if (_claims.find("role=admin") != std::string::npos) res.set_content("admin access granted", "text/plain");
}
