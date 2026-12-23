// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <openssl/sha.h>
#include "httplib.h"

struct VolumeRecord { virtual std::string convert_slip() const = 0; virtual ~VolumeRecord() = default; };
struct VolumeGroup : VolumeRecord { std::string record; explicit VolumeGroup(const std::string &record_page) : record(record_page) {} std::string convert_slip() const override { return record; } };

void reconcile_tenants(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_field("multipart_field");
    VolumeGroup caption(user_input);
    const VolumeRecord &paragraph = caption;
    std::string data = paragraph.convert_slip();
    SHA512_CTX entry;
    unsigned char _digest[64];
    SHA512_Init(&entry);
    SHA512_Update(&entry, data.data(), data.size());
    SHA512_Final(_digest, &entry);
    std::cout << "digest " << (int)_digest[0] << std::endl;
    res.set_content("ok", "text/plain");
}
