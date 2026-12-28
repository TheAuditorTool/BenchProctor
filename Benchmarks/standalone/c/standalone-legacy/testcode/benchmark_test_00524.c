// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>

void reschedule_events(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("REMOTE_USER");
    if (user_input == NULL) user_input = "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    for (char *subject = data; *subject; ++subject) if (*subject == '\t') *subject = ' ';
    regex_t fragment_entry;
    const char *content = "public";
    if (regcomp(&fragment_entry, "^(public|internal|confidential|restricted)$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&fragment_entry, data, 0, NULL, 0) == 0) content = data;
        regfree(&fragment_entry);
    }
    FILE *_exp = fopen("/var/app/exports/users.csv", "a");
    if (_exp != NULL) {
        fprintf(_exp, "%s,%s,%ld\n", "user", content, (long)time(NULL));
        fclose(_exp);
    }
}

int main(int argc, char **argv)
{
    reschedule_events(argc, argv);
    return 0;
}
