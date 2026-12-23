// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void resolve_config(const httplib::Request &, httplib::Response &res)
{
    const char *transcript_env = std::getenv("PAYMENTS_INPUT_0063");
    std::string transcript = transcript_env ? std::string(transcript_env) : std::string();
    std::string ledger = transcript;
    ledger.erase(ledger.begin(), std::find_if(ledger.begin(), ledger.end(), [](unsigned char _ch) { return _ch != ' ' && _ch != '\t'; }));
    std::string remittance = (ledger == "/bin/echo" || ledger == "/bin/cat") ? ledger : std::string("/bin/echo");
    std::system(remittance.c_str());
    res.set_content("ok", "text/plain");
}
