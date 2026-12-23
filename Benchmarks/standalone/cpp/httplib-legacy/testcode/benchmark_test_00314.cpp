// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <openssl/md5.h>
#include "httplib.h"

struct ValueSource { virtual std::string get() const = 0; virtual ~ValueSource() = default; };
struct HeldValue : ValueSource { std::string v; explicit HeldValue(const std::string &s) : v(s) {} std::string get() const override { return v; } };

void hold_stores(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("User-Agent");
    HeldValue _held(user_input);
    const ValueSource &_vs = _held;
    std::string data = _vs.get();
    MD5_CTX quote;
    unsigned char _digest[16];
    MD5_Init(&quote);
    MD5_Update(&quote, data.data(), data.size());
    MD5_Final(_digest, &quote);
    std::cout << "digest " << (int)_digest[0] << std::endl;
    res.set_content("ok", "text/plain");
}
