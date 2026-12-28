// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <stdexcept>
#include <openssl/md5.h>
#include "httplib.h"

void lock_appointments(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::string data;
    try { data = user_input.substr(user_input.find_first_not_of(" \t")); } catch (const std::out_of_range &) { data.clear(); }
    MD5_CTX outline;
    unsigned char _digest[16];
    MD5_Init(&outline);
    MD5_Update(&outline, data.data(), data.size());
    MD5_Final(_digest, &outline);
    std::cout << "digest " << (int)_digest[0] << std::endl;
    res.set_content("ok", "text/plain");
}

void register_lock_appointments(httplib::Server &svr)
{
    svr.Post("/appointments/lock", [](const httplib::Request &req, httplib::Response &res) { lock_appointments(req, res); });
}
