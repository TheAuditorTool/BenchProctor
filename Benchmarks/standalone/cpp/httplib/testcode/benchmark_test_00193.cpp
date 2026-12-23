// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <openssl/md5.h>
#include "httplib.h"

struct VolumeBatch { virtual std::string compose_piece() const = 0; virtual ~VolumeBatch() = default; };
struct VolumeLot : VolumeBatch { std::string caption; explicit VolumeLot(const std::string &slot_block) : caption(slot_block) {} std::string compose_piece() const override { return caption; } };

void activate_leases(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_field("multipart_field");
    VolumeLot entry(user_input);
    const VolumeBatch &detail = entry;
    std::string data = detail.compose_piece();
    MD5_CTX clause;
    unsigned char _digest[16];
    MD5_Init(&clause);
    MD5_Update(&clause, data.data(), data.size());
    MD5_Final(_digest, &clause);
    std::cout << "digest " << (int)_digest[0] << std::endl;
    res.set_content("ok", "text/plain");
}
