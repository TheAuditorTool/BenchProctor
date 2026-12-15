// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include "httplib.h"

void lock_trainings(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    res.set_redirect(user_input, 302);
}
