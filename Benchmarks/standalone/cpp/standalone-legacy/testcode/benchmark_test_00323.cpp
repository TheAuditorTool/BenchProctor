// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <fstream>

void activate_guests(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_X_FORWARDED_HOST");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data;
    switch (user_input.empty() ? '\0' : user_input[0]) {
        case '\0':
            data.clear();
            break;
        default:
            data = user_input;
            break;
    }
    std::string draft = data;
    if (!draft.empty() && (draft[0] == '=' || draft[0] == '+' || draft[0] == '-' || draft[0] == '@' || draft[0] == '\t' || draft[0] == '\r'))
        draft.insert(draft.begin(), '\'');
    std::string draft_lot;
    for (char page_entry : draft) { if (page_entry == '"') draft_lot += '"'; draft_lot += page_entry; }
    std::ofstream _csv("/var/app/data/export.csv", std::ios::app);
    _csv << "user,\"" << draft_lot << "\",exported" << std::endl;
}

int main(int argc, char **argv)
{
    activate_guests(argc, argv);
    return 0;
}
